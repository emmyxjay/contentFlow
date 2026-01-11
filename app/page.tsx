import Link from 'next/link';
import { Header } from './components/header';
import { Footer } from './components/footer';
import { Button } from './components/ui/button';
import {
  Star,
  Shield,
  Zap,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { db } from '@/lib/db';

const testimonials = [
  {
    id: '1',
    customerName: 'Sarah Johnson',
    rating: 5,
    content:
      'SparkleNest transformed my home! The team was professional, thorough, and the booking process was so easy.',
  },
  {
    id: '2',
    customerName: 'Michael Chen',
    rating: 5,
    content:
      'Best cleaning service I\'ve used. The real-time pricing calculator made it so transparent.',
  },
  {
    id: '3',
    customerName: 'Emily Rodriguez',
    rating: 5,
    content:
      'Booked a deep clean on a Saturday and they arrived on time. Everything was spotless!',
  },
];

const faqItems = [
  {
    question: 'How is the price calculated?',
    answer:
      'We calculate pricing based on your home size (square footage), service type, rooms, bathrooms, spaces selected, and any add-ons. The price is transparent and shown in real-time as you build your booking.',
  },
  {
    question: 'Can I get a discount for recurring services?',
    answer:
      'Yes! We offer discounts for weekly (15%), biweekly (10%), and monthly (5%) recurring services. The discount is automatically applied in our booking system.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We serve the greater metropolitan area. Check our service page for a complete list of covered cities.',
  },
  {
    question: 'Do you do background checks?',
    answer:
      'Yes, all our cleaners are thoroughly vetted and background checked. We are insured and bonded for your peace of mind.',
  },
];

const howitworks = [
  {
    step: '1',
    title: 'Build Your Booking',
    description:
      'Select your service type, home size, and any add-ons. Watch the price update in real-time.',
  },
  {
    step: '2',
    title: 'Schedule & Confirm',
    description:
      'Choose your preferred date and time, enter your address and contact info, then review your booking.',
  },
  {
    step: '3',
    title: 'We Clean, You Relax',
    description:
      'Our professional team arrives and cleans your home. You receive a confirmation email with all the details.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Cleaning, <span className="text-sky-600">Transparent Pricing</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Book your home cleaning online with real-time pricing. See the exact cost before you confirm.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="btn-primary">
              <Link href="/book">Book a Cleaning</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">View Services</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-sky-600">1000+</div>
              <p className="text-sm text-gray-600">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-bold">4.9</span>
              </div>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Shield className="h-5 w-5 text-green-600" />
              <div className="text-left">
                <p className="text-sm font-semibold">Insured &</p>
                <p className="text-sm font-semibold">Bonded</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sky-600">5K+</div>
              <p className="text-sm text-gray-600">Cleanings Done</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Choose the perfect cleaning service for your home
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Standard Cleaning',
                description:
                  'Regular maintenance cleaning including dusting, vacuuming, mopping, and bathroom tidying.',
                price: 'From $150',
              },
              {
                title: 'Deep Cleaning',
                description:
                  'Thorough, detailed cleaning including baseboards, inside cabinets, and hard-to-reach areas.',
                price: '1.5x Standard',
              },
              {
                title: 'Move-Out Cleaning',
                description:
                  'Complete move-out cleaning perfect for renters. Includes all surfaces and appliances.',
                price: '1.8x Standard',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-sky-600 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/services">View All Services & Add-ons</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Simple, transparent, and convenient booking in just 3 steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howitworks.map((item) => (
              <div key={item.step} className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="bg-sky-100 text-sky-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">
              Join over 1000 satisfied customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-lg p-6 border border-gray-200"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
                <p className="font-semibold text-gray-900">
                  {testimonial.customerName}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Find answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            {faqItems.slice(0, 4).map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {item.question}
                </h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/faq">
                View All FAQs <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-sky-600 to-sky-700 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Relax?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Book your cleaning service today with real-time pricing.
          </p>
          <Button asChild variant="outline" size="lg" className="bg-white text-sky-600 hover:bg-gray-100">
            <Link href="/book">Get Started Now</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
