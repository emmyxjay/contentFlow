import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const booking = await db.booking.findUnique({
      where: { id: params.id },
    });

    if (!booking) {
      return NextResponse.json(
        { message: 'Booking not found' },
        { status: 404 }
      );
    }

    // Generate ICS content
    const startTime = booking.scheduledDateTime;
    const endTime = new Date(
      startTime.getTime() + booking.estimatedDurationMinutes * 60000
    );

    const formatDate = (date: Date) => {
      return date
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}/, '');
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//SparkleNest Cleaning//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${booking.id}@sparklenest.com
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startTime)}
DTEND:${formatDate(endTime)}
SUMMARY:SparkleNest Cleaning - ${booking.serviceType.toUpperCase()}
DESCRIPTION:Cleaning service at ${booking.address}, ${booking.city}, ${booking.state} ${booking.zipCode}
LOCATION:${booking.address}, ${booking.city}, ${booking.state} ${booking.zipCode}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    return new NextResponse(icsContent, {
      headers: {
        'Content-Type': 'text/calendar',
        'Content-Disposition': `attachment; filename="sparklenest-${booking.id}.ics"`,
      },
    });
  } catch (error) {
    console.error('Error generating ICS:', error);
    return NextResponse.json(
      { message: 'Failed to generate calendar event' },
      { status: 500 }
    );
  }
}
