'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Select } from '@/app/components/ui/select';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { ArrowLeft, Download } from 'lucide-react';

interface BookingDetail {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  sqftValue: number;
  bedrooms: number;
  bathrooms: number;
  spacesSelected: string[];
  addOnsSelected: string[];
  frequency: string;
  scheduledDateTime: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  accessNotes: string;
  priceTotal: number;
  priceBreakdown: any;
  estimatedDurationMinutes: number;
  status: string;
  paymentStatus: string;
}

export default function BookingDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchBooking();
  }, [params.id]);

  const fetchBooking = async () => {
    try {
      const response = await fetch(`/api/admin/bookings/${params.id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch booking');
      }
      const data = await response.json();
      setBooking(data);
      setNewStatus(data.status);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async () => {
    if (!booking || newStatus === booking.status) return;

    setSaving(true);
    try {
      const response = await fetch(`/api/admin/bookings/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      setBooking({ ...booking, status: newStatus });
    } catch (err) {
      console.error('Error:', err);
      alert('Failed to update status');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadICS = () => {
    window.location.href = `/api/bookings/${params.id}/ics`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <p>Loading...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <p className="text-red-600">Booking not found</p>
      </div>
    );
  }

  const scheduledDateTime = new Date(booking.scheduledDateTime);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="container max-w-4xl">
        <div className="mb-6 flex items-center gap-4">
          <Button asChild variant="outline" size="sm">
            <Link href="/admin">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">
            Booking {booking.id.slice(0, 8)}
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Status Update */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Current Status</label>
                <Select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="mt-2"
                >
                  <option value="new">New</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="canceled">Canceled</option>
                </Select>
              </div>

              {newStatus !== booking.status && (
                <Button
                  onClick={handleStatusChange}
                  disabled={saving}
                  className="w-full btn-primary"
                >
                  {saving ? 'Saving...' : 'Update Status'}
                </Button>
              )}

              <Button
                onClick={handleDownloadICS}
                variant="outline"
                className="w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Download ICS
              </Button>
            </CardContent>
          </Card>

          {/* Key Info */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Service Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Type:</span>
                  <span className="font-medium capitalize">
                    {booking.serviceType.replace('-', ' ')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Square Footage:</span>
                  <span className="font-medium">{booking.sqftValue} sqft</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bedrooms / Bathrooms:</span>
                  <span className="font-medium">
                    {booking.bedrooms} / {booking.bathrooms}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="font-medium capitalize">
                    {booking.frequency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Est. Duration:</span>
                  <span className="font-medium">
                    {Math.ceil(booking.estimatedDurationMinutes / 60)} hours
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Customer Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Name</p>
                <p className="font-medium">{booking.customerName}</p>
              </div>
              <div>
                <p className="text-gray-600">Email</p>
                <p className="font-medium">{booking.email}</p>
              </div>
              <div>
                <p className="text-gray-600">Phone</p>
                <p className="font-medium">{booking.phone}</p>
              </div>
              <div>
                <p className="text-gray-600">Address</p>
                <p className="font-medium">
                  {booking.address}
                  <br />
                  {booking.city}, {booking.state} {booking.zipCode}
                </p>
              </div>
            </div>

            {booking.accessNotes && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-gray-600 text-sm">Access Notes</p>
                <p className="font-medium">{booking.accessNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scheduling */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Scheduled Date & Time</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">
              {formatDateTime(scheduledDateTime)}
            </p>
          </CardContent>
        </Card>

        {/* Pricing */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Price:</span>
              <span className="text-2xl font-bold text-sky-600">
                {formatCurrency(booking.priceTotal)}
              </span>
            </div>

            {booking.priceBreakdown && (
              <div className="pt-4 border-t space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>Base:</span>
                  <span>{formatCurrency(booking.priceBreakdown.basePrice)}</span>
                </div>
                {booking.priceBreakdown.bedroomAdjustment > 0 && (
                  <div className="flex justify-between">
                    <span>Bedrooms:</span>
                    <span>+{formatCurrency(booking.priceBreakdown.bedroomAdjustment)}</span>
                  </div>
                )}
                {booking.priceBreakdown.bathroomAdjustment > 0 && (
                  <div className="flex justify-between">
                    <span>Bathrooms:</span>
                    <span>+{formatCurrency(booking.priceBreakdown.bathroomAdjustment)}</span>
                  </div>
                )}
                {booking.priceBreakdown.spaceFees > 0 && (
                  <div className="flex justify-between">
                    <span>Spaces:</span>
                    <span>+{formatCurrency(booking.priceBreakdown.spaceFees)}</span>
                  </div>
                )}
                {booking.priceBreakdown.addOnFees > 0 && (
                  <div className="flex justify-between">
                    <span>Add-ons:</span>
                    <span>+{formatCurrency(booking.priceBreakdown.addOnFees)}</span>
                  </div>
                )}
                {booking.priceBreakdown.frequencyDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount:</span>
                    <span>-{formatCurrency(booking.priceBreakdown.frequencyDiscount)}</span>
                  </div>
                )}
              </div>
            )}

            <div className="pt-4 border-t">
              <p className="text-gray-600">Payment Status</p>
              <p className="font-medium capitalize">{booking.paymentStatus}</p>
            </div>
          </CardContent>
        </Card>

        {/* Meta */}
        <Card>
          <CardHeader>
            <CardTitle>Booking Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Created:</span>
              <span>{formatDateTime(new Date(booking.createdAt))}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
