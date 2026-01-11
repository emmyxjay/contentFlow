import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';

export const metadata = {
  title: 'FAQ - SparkleNest Cleaning',
  description: 'Frequently asked questions about SparkleNest Cleaning services.',
};

const faqs = [
  {
    category: 'Booking & Scheduling',
    items: [
      {
        q: 'How do I book a cleaning?',
        a: 'Visit our booking page, select your service type and home details, customize with add-ons, and choose your preferred date and time. Our system shows real-time pricing as you build your booking.',
      },
      {
        q: 'How far in advance do I need to book?',
        a: 'We recommend booking at least 48 hours in advance. However, we sometimes have same-day or next-day availability depending on our schedule.',
      },
      {
        q: 'Can I reschedule my cleaning?',
        a: 'Yes, you can reschedule for free up to 48 hours before your scheduled service. After that, a $25 fee applies.',
      },
      {
        q: 'What time should I expect the cleaners?',
        a: 'We provide a 2-hour window for arrival. You\'ll receive an email with the estimated arrival time and a phone number to call if you need to reach them.',
      },
    ],
  },
  {
    category: 'Pricing & Payment',
    items: [
      {
        q: 'How is the price calculated?',
        a: 'Price is based on square footage, service type, number of rooms, spaces to clean, and add-ons. The price shown in our calculator is what you\'ll pay.',
      },
      {
        q: 'Do you offer discounts for recurring services?',
        a: 'Yes! Weekly recurring services get 15% off, biweekly gets 10% off, and monthly gets 5% off.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept credit cards (Visa, Mastercard, American Express) via Stripe. You can also choose to pay on the day of service.',
      },
      {
        q: 'Is there a deposit required?',
        a: 'For bookings over $500, we may require a 25% deposit. This is shown in the final booking summary.',
      },
      {
        q: 'Are taxes included in the price?',
        a: 'The prices shown are before applicable sales taxes. Final tax amount will be calculated based on your location.',
      },
    ],
  },
  {
    category: 'Services & Cleaning',
    items: [
      {
        q: 'What\'s included in Standard Cleaning?',
        a: 'Dusting, vacuuming, mopping, bathroom cleaning, kitchen counters, trash removal, and optional bed changing.',
      },
      {
        q: 'What\'s the difference between Standard and Deep Cleaning?',
        a: 'Deep cleaning includes everything in standard plus inside cabinets, baseboards, window sills, appliance interiors, ceiling fans, under furniture, and grout cleaning.',
      },
      {
        q: 'How long does a typical cleaning take?',
        a: 'Duration depends on your home size and service type. We estimate time automatically in our system (typically 2-4 hours for an average home).',
      },
      {
        q: 'Can I request specific cleaning tasks?',
        a: 'Yes! You can add special requests during checkout. Our team will do their best to accommodate them.',
      },
      {
        q: 'Do you provide cleaning supplies?',
        a: 'Yes, we bring all necessary supplies. If you have specific products you prefer, let us know and we can use those instead.',
      },
      {
        q: 'Do you clean pet accidents?',
        a: 'We handle basic pet hair removal with our add-on service. For accidents, please mention it in your special requests and we\'ll assess.',
      },
    ],
  },
  {
    category: 'Safety & Trust',
    items: [
      {
        q: 'Are your cleaners background checked?',
        a: 'Yes, all team members pass thorough background checks before joining our team.',
      },
      {
        q: 'Are you insured and bonded?',
        a: 'Yes, we are fully insured and bonded to protect you and your home.',
      },
      {
        q: 'What if something gets broken?',
        a: 'Our insurance covers accidents. Report any damage immediately and we\'ll handle it. We strive for zero damage, but accidents happen and we take responsibility.',
      },
      {
        q: 'Do you offer a satisfaction guarantee?',
        a: 'Yes! If you\'re not satisfied with the cleaning, contact us within 24 hours. We\'ll send someone back to fix any issues at no extra cost.',
      },
      {
        q: 'How do you ensure client privacy?',
        a: 'Your address and personal information are encrypted and only shared with the assigned cleaning team member. We never sell or share your data.',
      },
      {
        q: 'What security measures do you have?',
        a: 'We verify all team members with photo ID, track cleaners via GPS during service, and maintain comprehensive records for every booking.',
      },
    ],
  },
  {
    category: 'Cancellation & Refunds',
    items: [
      {
        q: 'Can I cancel my booking?',
        a: 'Yes, you can cancel for free up to 48 hours before service. Cancellations within 48 hours may have a fee.',
      },
      {
        q: 'What\'s your refund policy?',
        a: 'We offer full refunds for cancellations made more than 48 hours in advance. For late cancellations, a $25 fee applies.',
      },
      {
        q: 'What if it rains on my scheduled day?',
        a: 'We show up rain or shine for interior cleaning. Exterior services may be rescheduled due to weather.',
      },
      {
        q: 'What if the cleaner doesn\'t show up?',
        a: 'This rarely happens, but if it does, contact us immediately. We\'ll send a replacement team and offer a $50 credit.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="container max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our services, pricing, and booking process.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24 px-4">
        <div className="container max-w-3xl">
          {faqs.map((section, sectionIdx) => (
            <div key={sectionIdx} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {section.category}
              </h2>

              <div className="space-y-6">
                {section.items.map((item, itemIdx) => (
                  <details
                    key={itemIdx}
                    className="group bg-gray-50 rounded-lg p-6 cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <summary className="flex justify-between items-start font-semibold text-gray-900 list-none">
                      <span>{item.q}</span>
                      <span className="ml-2 text-sky-600 group-open:rotate-180 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-gray-600">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 md:py-24 px-4 bg-sky-50">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Our customer support team is here to help. Contact us anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@sparklenest.com"
              className="btn-primary inline-flex items-center justify-center"
            >
              Email Us
            </a>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-900 hover:bg-gray-50"
            >
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
