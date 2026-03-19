from datetime import datetime, timedelta, time

from django.core.management.base import BaseCommand

from booking.models import Slot


class Command(BaseCommand):
    help = 'Seed the database with sample slots for the next week.'

    def handle(self, *args, **options):
        # Define a few time slots per day
        times = [time(9, 0), time(11, 0), time(14, 0), time(16, 0)]
        today = datetime.utcnow().date()
        created = 0
        for day_offset in range(0, 7):
            slot_date = today + timedelta(days=day_offset)
            for slot_time in times:
                slot, created_flag = Slot.objects.get_or_create(date=slot_date, time=slot_time)
                if created_flag:
                    created += 1

        self.stdout.write(self.style.SUCCESS(f'Created {created} slot(s) for the next 7 days.'))
