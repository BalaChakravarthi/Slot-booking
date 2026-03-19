from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import BookSlotView, GuestLoginView, LoginView, MyBookingsView, RegisterView, SlotViewSet

router = DefaultRouter()
router.register(r'slots', SlotViewSet, basename='slot')

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('guest-login/', GuestLoginView.as_view(), name='guest-login'),
    path('book-slot/', BookSlotView.as_view(), name='book-slot'),
    path('my-bookings/', MyBookingsView.as_view(), name='my-bookings'),
    path('', include(router.urls)),
]
