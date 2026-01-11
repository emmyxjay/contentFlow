import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { DEFAULT_PRICING_CONFIG } from '@/lib/pricing/schema';
import { calculatePrice, validatePricingInput } from '@/lib/pricing/calculator';
import { sendBookingConfirmation, sendAdminNotification } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    if (!body.customerName || !body.email || !body.phone || !body.address) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate pricing on server (critical security step)
    const config = DEFAULT_PRICING_CONFIG;

    const validationResult = validatePricingInput(
      {
        serviceType: body.serviceType,
        sqftValue: body.sqftValue,
        bedrooms: body.bedrooms,
        bathrooms: body.bathrooms,
        spacesSelected: body.spacesSelected || [],
        addOnsSelected: body.addOnsSelected || [],
        frequency: body.frequency,
      },
      config
    );

    if (!validationResult.valid) {
      return NextResponse.json(
        { message: `Invalid pricing input: ${validationResult.errors.join(', ')}` },
        { status: 400 }
      );
    }

    // Recalculate price server-side (never trust client)
    const serverPrice = calculatePrice(
      {
        serviceType: body.serviceType,
        sqftValue: body.sqftValue,
        bedrooms: body.bedrooms,
        bathrooms: body.bathrooms,
        spacesSelected: body.spacesSelected || [],
        addOnsSelected: body.addOnsSelected || [],
        frequency: body.frequency,
      },
      config
    );

    // Verify price hasn't been tampered with (allow 1% tolerance for rounding)
    const clientTotal = parseFloat(body.priceTotal);
    const serverTotal = serverPrice.total;
    const priceTolerance = serverTotal * 0.01;

    if (Math.abs(clientTotal - serverTotal) > priceTolerance) {
      console.error(
        `Price mismatch: client=${clientTotal}, server=${serverTotal}`
      );
      return NextResponse.json(
        { message: 'Price validation failed' },
        { status: 400 }
      );
    }

    // Create booking in database
    const booking = await db.booking.create({
      data: {
        serviceType: body.serviceType,
        sqftValue: body.sqftValue,
        bedrooms: body.bedrooms,
        bathrooms: body.bathrooms,
        spacesSelected: JSON.stringify(body.spacesSelected || []),
        addOnsSelected: JSON.stringify(body.addOnsSelected || []),
        frequency: body.frequency,
        scheduledDateTime: new Date(`${body.scheduledDate}T${body.scheduledTime}`),
        customerName: body.customerName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        city: body.city,
        state: body.state,
        zipCode: body.zipCode,
        accessNotes: body.accessNotes || '',
        priceTotal: serverTotal,
        priceBreakdown: JSON.stringify(serverPrice),
        estimatedDurationMinutes: body.estimatedDurationMinutes,
        status: 'new',
        paymentStatus: 'pending',
        paymentMethod: 'later',
      },
    });

    // Send confirmation emails asynchronously
    try {
      const adminEmail = process.env.ADMIN_EMAIL || 'admin@sparklenest.com';

      await Promise.all([
        sendBookingConfirmation(booking.email, {
          id: booking.id,
          customerName: booking.customerName,
          serviceType: booking.serviceType,
          scheduledDateTime: booking.scheduledDateTime.toISOString(),
          address: booking.address,
          priceTotal: booking.priceTotal,
          estimatedDurationMinutes: booking.estimatedDurationMinutes,
        }),
        sendAdminNotification(adminEmail, {
          id: booking.id,
          customerName: booking.customerName,
          customerEmail: booking.email,
          customerPhone: booking.phone,
          serviceType: booking.serviceType,
          scheduledDateTime: booking.scheduledDateTime.toISOString(),
          address: booking.address,
          priceTotal: booking.priceTotal,
        }),
      ]);
    } catch (emailError) {
      console.error('Failed to send emails:', emailError);
      // Don't fail the booking if emails fail
    }

    return NextResponse.json({
      id: booking.id,
      message: 'Booking created successfully',
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { message: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
