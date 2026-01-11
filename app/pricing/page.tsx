import Link from 'next/link';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/app/components/ui/button';
import { MiniPricingCalculator } from '@/app/components/booking/mini-calculator';

export const metadata = {
  title: 'Pricing - SparkleNest Cleaning',
  description: 'Transparent pricing for professional home cleaning. See your price in real-time.',
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="container max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transparent, Fair Pricing
          </h1>
          <p className="text-lg text-gray-600">
            Our pricing is based on your home size, service type, and selected options. No hidden fees—what you see is what you pay.
          </p>
        </div>
      </section>

      {/* Pricing Explanation */}
      <section className="py-16 md:py-24 px-4">
        <div className="container max-w-3xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Calculate Price</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-sky-600 pl-4">
                  <h3 className="font-semibold text-gray-900">1. Home Size (Square Footage)</h3>
                  <p className="text-gray-600">
                    We use square footage tiers. Larger homes require more time and materials.
                  </p>
                </div>

                <div className="border-l-4 border-sky-600 pl-4">
                  <h3 className="font-semibold text-gray-900">2. Service Type</h3>
                  <p className="text-gray-600">
                    Standard (1x), Deep Clean (1.5x), or Move-Out (1.8x) multiply the base price.
                  </p>
                </div>

                <div className="border-l-4 border-sky-600 pl-4">
                  <h3 className="font-semibold text-gray-900">3. Rooms & Bathrooms</h3>
                  <p className="text-gray-600">
                    Extra bedrooms ($30 each) and bathrooms ($25 each) add to your price.
                  </p>
                </div>

                <div className="border-l-4 border-sky-600 pl-4">
                  <h3 className="font-semibold text-gray-900">4. Spaces to Clean</h3>
                  <p className="text-gray-600">
                    Select which rooms/areas need cleaning. Kitchen ($40), living room ($35), etc.
                  </p>
                </div>

                <div className="border-l-4 border-sky-600 pl-4">
                  <h3 className="font-semibold text-gray-900">5. Add-Ons</h3>
                  <p className="text-gray-600">
                    Optional premium services like oven cleaning ($40), window cleaning ($35+), etc.
                  </p>
                </div>

                <div className="border-l-4 border-sky-600 pl-4">
                  <h3 className="font-semibold text-gray-900">6. Frequency Discounts</h3>
                  <p className="text-gray-600">
                    Recurring services get discounts: Weekly (15%), Biweekly (10%), Monthly (5%).
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pricing Examples</h2>
              <div className="grid gap-4">
                {[
                  {
                    title: '2BR/1BA Standard Clean (1,200 sqft)',
                    items: [
                      'Base Price: $250',
                      'Bedrooms (1): +$30',
                      'Bathrooms (1): +$25',
                      'Kitchen: +$40',
                      'Living Room: +$35',
                      'Total: $380',
                    ],
                  },
                  {
                    title: '3BR/2BA Deep Clean (2,000 sqft)',
                    items: [
                      'Base Price: $375 (1.5x multiplier)',
                      'Bedrooms (2): +$60',
                      'Bathrooms (2): +$50',
                      'Kitchen: +$40',
                      'Living Room: +$35',
                      'Office: +$30',
                      'Total: $590',
                    ],
                  },
                  {
                    title: 'Move-Out + Add-ons',
                    items: [
                      'Base Price (1.8x): $450',
                      'Rooms: +$170',
                      'Oven Cleaning: +$40',
                      'Inside Fridge: +$30',
                      'Windows Interior: +$35',
                      'Total: $725',
                    ],
                  },
                ].map((example, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">{example.title}</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {example.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Calculator */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="container max-w-2xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Calculate Your Price
          </h2>
          <MiniPricingCalculator />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 px-4">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Pricing Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'Is there a minimum charge?',
                a: 'Yes, we have a minimum charge of $100 for our services.',
              },
              {
                q: 'Do you charge travel fees?',
                a: 'We charge a $15 travel fee, which is included in the final price shown in our calculator.',
              },
              {
                q: 'Are taxes included?',
                a: 'The prices shown are before any applicable sales taxes, which will be added at checkout if applicable.',
              },
              {
                q: 'Can I get a refund if I cancel?',
                a: 'Yes, we offer full refunds for cancellations made 48 hours before your scheduled service.',
              },
              {
                q: 'Do discounts stack?',
                a: 'We apply one discount at a time. Frequency discounts are the primary discount applied.',
              },
              {
                q: 'What if my estimate is wrong?',
                a: 'If your home is significantly different, we can adjust the price. We always confirm the final price before starting.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 bg-sky-50">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            See Your Final Price
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Build your custom booking package and see the exact price in real-time.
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
