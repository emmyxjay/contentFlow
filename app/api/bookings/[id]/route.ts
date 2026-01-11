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

    return NextResponse.json({
      id: booking.id,
      customerName: booking.customerName,
      email: booking.email,
      phone: booking.phone,
      scheduledDateTime: booking.scheduledDateTime,
      address: booking.address,
      city: booking.city,
      state: booking.state,
      zipCode: booking.zipCode,
      priceTotal: booking.priceTotal,
      estimatedDurationMinutes: booking.estimatedDurationMinutes,
      serviceType: booking.serviceType,
      status: booking.status,
    });
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json(
      { message: 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}
