import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Check auth (simplified for MVP)
    const authCookie = request.cookies.get('admin_authenticated');
    if (!authCookie) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const bookings = await db.booking.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    return NextResponse.json(
      bookings.map((booking) => ({
        id: booking.id,
        createdAt: booking.createdAt,
        customerName: booking.customerName,
        email: booking.email,
        phone: booking.phone,
        serviceType: booking.serviceType,
        scheduledDateTime: booking.scheduledDateTime,
        address: booking.address,
        city: booking.city,
        state: booking.state,
        zipCode: booking.zipCode,
        priceTotal: booking.priceTotal,
        status: booking.status,
        paymentStatus: booking.paymentStatus,
      }))
    );
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { message: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}
