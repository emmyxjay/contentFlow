import Link from 'next/link';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Card, CardContent } from '@/app/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Us - SparkleNest Cleaning',
  description: 'Get in touch with SparkleNest Cleaning. Contact us for support or questions.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 md:py-20 px-4 bg-gray-50">
          <div className="container max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-gray-600">
              Have questions? We'd love to hear from you. Reach out anytime.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4">
          <div className="container max-w-4xl grid md:grid-cols-3 gap-8 mb-12">
            {/* Phone */}
            <Card>
              <CardContent className="pt-6 text-center">
                <Phone className="w-8 h-8 text-sky-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                <p className="text-sm text-gray-600">
                  Call us anytime during business hours
                </p>
                <a
                  href="tel:+15551234567"
                  className="text-sky-600 font-semibold mt-2 block hover:text-sky-700"
                >
                  (555) 123-4567
                </a>
              </CardContent>
            </Card>

            {/* Email */}
            <Card>
              <CardContent className="pt-6 text-center">
                <Mail className="w-8 h-8 text-sky-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <p className="text-sm text-gray-600">
                  Send us an email anytime
                </p>
                <a
                  href="mailto:hello@sparklenest.com"
                  className="text-sky-600 font-semibold mt-2 block hover:text-sky-700"
                >
                  hello@sparklenest.com
                </a>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card>
              <CardContent className="pt-6 text-center">
                <Clock className="w-8 h-8 text-sky-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Hours</h3>
                <p className="text-sm text-gray-600">
                  Mon - Fri: 9am - 6pm
                  <br />
                  Sat - Sun: 10am - 4pm
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Send us a Message
                </h2>

                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="What is this about?"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help..."
                      rows={6}
                      className="mt-2"
                    />
                  </div>

                  <Button type="submit" className="w-full btn-primary">
                    Send Message
                  </Button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-4">
                  We'll get back to you within 24 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 px-4 bg-sky-50">
          <div className="container text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Book?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Why wait? Schedule your cleaning today with our easy online booking system.
            </p>
            <Button asChild size="lg" className="btn-primary">
              <Link href="/book">Book a Cleaning</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
