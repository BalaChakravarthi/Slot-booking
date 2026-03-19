from django.contrib import admin

from .models import Booking, Slot


@admin.register(Slot)
class SlotAdmin(admin.ModelAdmin):
    list_display = ('id', 'date', 'time', 'is_booked')
    list_filter = ('date', 'is_booked')
    search_fields = ('date',)


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'slot', 'booked_at')
    list_filter = ('booked_at',)
    search_fields = ('user__username', 'slot__date')
