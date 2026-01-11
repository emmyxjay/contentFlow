import Link from 'next/link';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Services - SparkleNest Cleaning',
  description: 'Professional cleaning services including standard, deep, and move-out cleaning.',
};

const services = [
  {
    id: 'standard',
    title: 'Standard Cleaning',
    description: 'Regular maintenance cleaning for a tidy home',
    price: 'From $150',
    multiplier: '1x',
    includes: [
      'Dusting all surfaces',
      'Vacuuming floors',
      'Mopping hard floors',
      'Bathroom cleaning',
      'Kitchen counters and sink',
      'Trash removal',
      'Bed changing (optional)',
    ],
  },
  {
    id: 'deep',
    title: 'Deep Cleaning',
    description: 'Thorough, detailed cleaning of your entire home',
    price: 'From $225',
    multiplier: '1.5x',
    includes: [
      'Everything in Standard, plus:',
      'Inside cabinets and drawers',
      'Baseboards and trim',
      'Window sills and frames',
      'Inside appliances',
      'Ceiling fans and vents',
      'Under furniture',
      'Grout cleaning',
    ],
  },
  {
    id: 'move-out',
    title: 'Move-Out Cleaning',
    description: 'Complete move-out ready cleaning',
    price: 'From $270',
    multiplier: '1.8x',
    includes: [
      'Everything in Deep Clean, plus:',
      'Wall cleaning',
      'Light fixture cleaning',
      'Door frames cleaned',
      'All closets cleaned',
      'Move-out inspection ready',
      'Carpet spot cleaning',
      'Detailed touch-up areas',
    ],
  },
];

const addOns = [
  { id: 'inside_fridge', name: 'Inside Fridge Deep Clean', basePrice: '$30', time: '20 min' },
  { id: 'oven', name: 'Oven Deep Clean', basePrice: '$40', time: '30 min' },
  { id: 'windows_interior', name: 'Interior Windows', basePrice: '$35', time: '25 min' },
  { id: 'windows_exterior', name: 'Exterior Windows', basePrice: '$50', time: '35 min' },
  { id: 'cabinets', name: 'Cabinet Interiors', basePrice: '$45', time: '30 min' },
  { id: 'baseboards', name: 'Baseboards Detail', basePrice: '$25', time: '20 min' },
  { id: 'laundry', name: 'Laundry Service', basePrice: '$30', time: '25 min' },
  { id: 'pet_hair', name: 'Pet Hair Removal', basePrice: '$35', time: '25 min' },
  { id: 'blinds', name: 'Blinds Cleaning', basePrice: '$30', time: '20 min' },
  { id: 'carpet_spot_clean', name: 'Carpet Spot Cleaning', basePrice: '$20', time: '15 min' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="container max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-lg text-gray-600">
            Choose from our range of professional cleaning services, or customize your own combination of services and add-ons.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24 px-4">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-2xl font-bold text-sky-600">{service.price}</p>
                    <p className="text-sm text-gray-500">Price multiplier: {service.multiplier}</p>
                  </div>

                  <div className="space-y-2">
                    {service.includes.map((item, idx) => (
                      <div key={idx} className="flex gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild className="w-full btn-primary">
                    <Link href={`/book?service=${service.id}`}>
                      Choose This Service
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Add-Ons & Upgrades
            </h2>
            <p className="text-lg text-gray-600">
              Enhance your cleaning service with optional add-ons. Mix and match to customize your perfect cleaning package.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addOns.map((addon) => (
              <Card key={addon.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{addon.name}</h3>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-2xl font-bold text-sky-600">{addon.basePrice}</p>
                      <p className="text-xs text-gray-500">{addon.time}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Spaces */}
      <section className="py-16 md:py-24 px-4">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            Spaces & Rooms
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Kitchen', price: '$40' },
              { name: 'Living Room', price: '$35' },
              { name: 'Dining Room', price: '$30' },
              { name: 'Home Office', price: '$30' },
              { name: 'Guest Room', price: '$30' },
              { name: 'Laundry Room', price: '$25' },
              { name: 'Garage', price: '$50' },
              { name: 'Balcony/Patio', price: '$20' },
            ].map((space) => (
              <Card key={space.name}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{space.name}</h3>
                  <p className="text-xl font-bold text-sky-600">{space.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 bg-sky-50">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Get Your Home Sparkling?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Build your custom cleaning package with our real-time pricing calculator.
          </p>
          <Button asChild size="lg" className="btn-primary">
            <Link href="/book">Start Your Booking</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
