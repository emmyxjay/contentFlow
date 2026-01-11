'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { CheckCircle2, Calendar, Clock, MapPin, DollarSign } from 'lucide-react';
import { formatCurrency, formatDateTime } from '@/lib/utils';

interface BookingData {
  id: string;
  customerName: string;
  email: string;
  scheduledDateTime: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  priceTotal: number;
  estimatedDurationMinutes: number;
  serviceType: string;
}

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('id');
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!bookingId) {
      setError('No booking ID found');
      setLoading(false);
      return;
    }

    const fetchBooking = async () => {
      try {
        const response = await fetch(`/api/bookings/${bookingId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch booking');
        }
        const data = await response.json();
        setBooking(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load booking');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600">Loading your booking...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6">
              <p className="text-red-600 text-center mb-4">
                {error || 'Booking not found'}
              </p>
              <Button asChild className="w-full btn-primary">
                <Link href="/book">Try Again</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const scheduledDate = new Date(booking.scheduledDateTime);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 py-12 px-4">
        <div className="container max-w-2xl">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Booking Confirmed!
            </h1>
            <p className="text-lg text-gray-600">
              Your cleaning service has been scheduled successfully.
            </p>
          </div>

          {/* Booking Details */}
          <Card className="mb-6">
            <CardContent className="pt-6 space-y-6">
              <div className="border-b pb-6">
                <p className="text-sm text-gray-600 mb-1">Booking ID</p>
                <p className="text-2xl font-mono font-bold text-gray-900">
                  {booking.id}
                </p>
              </div>

              {/* Service Type */}
              <div className="flex items-start gap-4 pb-6 border-b">
                <div className="text-2xl">🧹</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Service Type</p>
                  <p className="text-lg font-semibold text-gray-900 capitalize">
                    {booking.serviceType.replace('-', ' ')} Cleaning
                  </p>
                </div>
              </div>

              {/* Schedule */}
              <div className="flex items-start gap-4 pb-6 border-b">
                <Calendar className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Scheduled Date & Time</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {scheduledDate.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    Around {scheduledDate.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    We'll arrive within a 2-hour window
                  </p>
                </div>
              </div>

              {/* Duration */}
              <div className="flex items-start gap-4 pb-6 border-b">
                <Clock className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Estimated Duration</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {Math.ceil(booking.estimatedDurationMinutes / 60)} hours{' '}
                    {booking.estimatedDurationMinutes % 60 > 0 &&
                      `${booking.estimatedDurationMinutes % 60}m`}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 pb-6 border-b">
                <MapPin className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Service Address</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {booking.address}
                  </p>
                  <p className="text-gray-700">
                    {booking.city}, {booking.state} {booking.zipCode}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-start gap-4">
                <DollarSign className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Total Price</p>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(booking.priceTotal)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="bg-blue-50 border-blue-200 mb-6">
            <CardContent className="pt-6 space-y-4">
              <h2 className="text-lg font-semibold text-blue-900">
                What Happens Next?
              </h2>

              <ol className="space-y-3 text-sm text-blue-900">
                <li className="flex gap-3">
                  <span className="font-bold flex-shrink-0">1.</span>
                  <span>
                    We've sent a confirmation email to <strong>{booking.email}</strong>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold flex-shrink-0">2.</span>
                  <span>
                    You'll receive a reminder email 24 hours before your scheduled service
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold flex-shrink-0">3.</span>
                  <span>
                    On the day of service, we'll call you within the 2-hour arrival window
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold flex-shrink-0">4.</span>
                  <span>
                    Our team will arrive and clean your home. Payment is due upon completion.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold flex-shrink-0">5.</span>
                  <span>
                    You'll receive a follow-up survey to rate your experience
                  </span>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Important Info */}
          <Card className="bg-amber-50 border-amber-200 mb-8">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-amber-900 mb-3">
                Important Information
              </h3>
              <ul className="space-y-2 text-sm text-amber-900">
                <li>
                  ✓ <strong>Reschedule anytime:</strong> You can reschedule for free up to 48 hours before service.
                </li>
                <li>
                  ✓ <strong>Satisfaction guarantee:</strong> If you're not satisfied, contact us within 24 hours.
                </li>
                <li>
                  ✓ <strong>Insured & bonded:</strong> We're fully insured and bonded for your protection.
                </li>
                <li>
                  ✓ <strong>Privacy:</strong> Your information is encrypted and secure.
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1 btn-primary">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <Link href="/book">Schedule Another</Link>
            </Button>
          </div>

          {/* Calendar Link */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-2">
              Add to your calendar
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/api/bookings/${booking.id}/ics`}>
                Download Calendar Event
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
