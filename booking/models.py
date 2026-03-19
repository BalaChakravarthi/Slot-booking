from django.conf import settings
from django.db import models
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver


class Slot(models.Model):
    date = models.DateField()
    time = models.TimeField()
    is_booked = models.BooleanField(default=False)

    class Meta:
        ordering = ['date', 'time']
        unique_together = ('date', 'time')

    def __str__(self):
        return f"{self.date} {self.time} - {'Booked' if self.is_booked else 'Available'}"


class Booking(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings')
    slot = models.OneToOneField(Slot, on_delete=models.CASCADE, related_name='booking')
    booked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-booked_at']

    def __str__(self):
        return f"Booking {self.id} - {self.user} -> {self.slot}"


@receiver(post_save, sender=Booking)
def _mark_slot_booked(sender, instance, created, **kwargs):
    if created:
        slot = instance.slot
        if not slot.is_booked:
            slot.is_booked = True
            slot.save(update_fields=['is_booked'])


@receiver(post_delete, sender=Booking)
def _mark_slot_available(sender, instance, **kwargs):
    slot = instance.slot
    if slot.is_booked:
        slot.is_booked = False
        slot.save(update_fields=['is_booked'])
