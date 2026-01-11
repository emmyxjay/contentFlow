'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select } from '@/app/components/ui/select';
import { LogOut, Plus, Settings, Eye } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

interface Booking {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  scheduledDateTime: string;
  address: string;
  city: string;
  priceTotal: number;
  status: string;
  paymentStatus: string;
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    fetchBookings();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      router.push('/admin/login');
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/admin/bookings');
      if (!response.ok) {
        if (response.status === 401) {
          router.push('/admin/login');
          return;
        }
        throw new Error('Failed to fetch bookings');
      }
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    router.push('/admin/login');
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
    const matchesSearch =
      searchTerm === '' ||
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.includes(searchTerm);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-600">Manage bookings and settings</p>
          </div>

          <div className="flex gap-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/admin/pricing">
                <Settings className="w-4 h-4 mr-2" />
                Pricing Config
              </Link>
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="text-red-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {bookings.length}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600">New Bookings</p>
              <p className="text-3xl font-bold text-sky-600 mt-2">
                {bookings.filter((b) => b.status === 'new').length}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600">Confirmed</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {bookings.filter((b) => b.status === 'confirmed').length}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {formatCurrency(
                  bookings.reduce((sum, b) => sum + b.priceTotal, 0)
                )}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Bookings List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Bookings</span>
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="search" className="text-xs">
                  Search
                </Label>
                <Input
                  id="search"
                  placeholder="Search by name, email, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="sm:w-48">
                <Label htmlFor="status" className="text-xs">
                  Status
                </Label>
                <Select
                  id="status"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="mt-1"
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="canceled">Canceled</option>
                </Select>
              </div>
            </div>

            {/* Table */}
            {loading ? (
              <p className="text-center py-8 text-gray-600">Loading...</p>
            ) : error ? (
              <p className="text-center py-8 text-red-600">{error}</p>
            ) : filteredBookings.length === 0 ? (
              <p className="text-center py-8 text-gray-600">No bookings found</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-2 font-semibold">ID</th>
                      <th className="text-left py-3 px-2 font-semibold">Customer</th>
                      <th className="text-left py-3 px-2 font-semibold">Service</th>
                      <th className="text-left py-3 px-2 font-semibold">Date</th>
                      <th className="text-right py-3 px-2 font-semibold">Price</th>
                      <th className="text-left py-3 px-2 font-semibold">Status</th>
                      <th className="text-center py-3 px-2 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-2 font-mono text-xs">{booking.id.slice(0, 8)}</td>
                        <td className="py-3 px-2">
                          <div>
                            <p className="font-medium">{booking.customerName}</p>
                            <p className="text-xs text-gray-600">{booking.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-2 capitalize text-xs">
                          {booking.serviceType.replace('-', ' ')}
                        </td>
                        <td className="py-3 px-2 text-xs">
                          {formatDate(new Date(booking.scheduledDateTime))}
                        </td>
                        <td className="py-3 px-2 text-right font-semibold">
                          {formatCurrency(booking.priceTotal)}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'new'
                              ? 'bg-blue-100 text-blue-800'
                              : booking.status === 'confirmed'
                              ? 'bg-green-100 text-green-800'
                              : booking.status === 'completed'
                              ? 'bg-gray-100 text-gray-800'
                              : booking.status === 'canceled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-center">
                          <Button asChild variant="ghost" size="sm">
                            <Link href={`/admin/bookings/${booking.id}`}>
                              <Eye className="w-4 h-4" />
                            </Link>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
