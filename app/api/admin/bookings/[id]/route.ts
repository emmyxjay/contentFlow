import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check auth
    const authCookie = request.cookies.get('admin_authenticated');
    if (!authCookie) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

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
      createdAt: booking.createdAt,
      customerName: booking.customerName,
      email: booking.email,
      phone: booking.phone,
      serviceType: booking.serviceType,
      sqftValue: booking.sqftValue,
      bedrooms: booking.bedrooms,
      bathrooms: booking.bathrooms,
      spacesSelected: JSON.parse(booking.spacesSelected),
      addOnsSelected: JSON.parse(booking.addOnsSelected),
      frequency: booking.frequency,
      scheduledDateTime: booking.scheduledDateTime,
      address: booking.address,
      city: booking.city,
      state: booking.state,
      zipCode: booking.zipCode,
      accessNotes: booking.accessNotes,
      priceTotal: booking.priceTotal,
      priceBreakdown: JSON.parse(booking.priceBreakdown),
      estimatedDurationMinutes: booking.estimatedDurationMinutes,
      status: booking.status,
      paymentStatus: booking.paymentStatus,
    });
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json(
      { message: 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check auth
    const authCookie = request.cookies.get('admin_authenticated');
    if (!authCookie) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { status } = await request.json();

    const booking = await db.booking.update({
      where: { id: params.id },
      data: { status },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { message: 'Failed to update booking' },
      { status: 500 }
    );
  }
}
