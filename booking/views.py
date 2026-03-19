from datetime import date, time

from django.contrib.auth.models import User
from django.db import transaction
from django.utils import timezone
from rest_framework import generics, status, viewsets
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import Booking, Slot
from .serializers import (
    BookingSerializer,
    EmailTokenObtainPairSerializer,
    RegisterSerializer,
    SlotSerializer,
    UserSerializer,
)


DEFAULT_SLOT_TIMES = (
    time(9, 0),
    time(11, 0),
    time(14, 0),
    time(16, 0),
)


class RegisterView(generics.CreateAPIView):
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {
                'message': 'Registration successful. Please login.',
                'user': UserSerializer(user).data,
            },
            status=status.HTTP_201_CREATED,
        )


class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]
    serializer_class = EmailTokenObtainPairSerializer


class GuestLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        # Create a temporary user account for guests.
        # This user is not expected to be managed/long-lived in production.
        import uuid

        username = f"guest_{uuid.uuid4().hex[:12]}"
        user = User.objects.create_user(username=username)
        user.first_name = "Guest"
        user.set_unusable_password()
        user.save()

        refresh = RefreshToken.for_user(user)
        return Response(
            {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data,
            },
            status=status.HTTP_201_CREATED,
        )

class SlotViewSet(viewsets.ModelViewSet):
    queryset = Slot.objects.all().order_by('date', 'time')
    serializer_class = SlotSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAdminUser()]

    def get_queryset(self):
        queryset = super().get_queryset()
        requested_date = self.request.query_params.get('date')
        if requested_date:
            parsed_date = self._parse_date(requested_date)
            if parsed_date and parsed_date >= timezone.localdate():
                self._ensure_daily_slots(parsed_date)
            queryset = queryset.filter(date=requested_date)
        return queryset

    def _parse_date(self, value):
        try:
            return date.fromisoformat(value)
        except (TypeError, ValueError):
            return None

    def _ensure_daily_slots(self, slot_date):
        if Slot.objects.filter(date=slot_date).exists():
            return

        Slot.objects.bulk_create(
            [Slot(date=slot_date, time=slot_time) for slot_time in DEFAULT_SLOT_TIMES],
            ignore_conflicts=True,
        )


class BookSlotView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        slot_id = request.data.get('slot_id')
        if not slot_id:
            return Response(
                {'detail': 'Missing slot_id in request body.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            with transaction.atomic():
                slot = Slot.objects.select_for_update().get(id=slot_id)
                if slot.is_booked:
                    return Response(
                        {'detail': 'This slot has already been booked.'},
                        status=status.HTTP_400_BAD_REQUEST,
                    )

                booking = Booking.objects.create(user=request.user, slot=slot)
                return Response(BookingSerializer(booking).data, status=status.HTTP_201_CREATED)
        except Slot.DoesNotExist:
            return Response(
                {'detail': 'Slot not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )


class MyBookingsView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = BookingSerializer

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user).select_related('slot')
