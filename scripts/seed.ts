import { db } from '@/lib/db';
import { DEFAULT_PRICING_CONFIG } from '@/lib/pricing/schema';

const testimonials = [
  {
    customerName: 'Sarah Johnson',
    content:
      'SparkleNest transformed my home! The team was professional, thorough, and the booking process was so easy. Highly recommended!',
    rating: 5,
  },
  {
    customerName: 'Michael Chen',
    content:
      'Best cleaning service I\'ve used. The real-time pricing calculator was transparent and helpful. Great value for money.',
    rating: 5,
  },
  {
    customerName: 'Emily Rodriguez',
    content:
      'Booked a deep clean on a Saturday and they arrived on time. Everything was spotless! Will definitely book again.',
    rating: 5,
  },
  {
    customerName: 'David Martinez',
    content:
      'Professional, punctual, and thorough. They left my home spotless. The booking system is intuitive and the pricing is fair.',
    rating: 5,
  },
  {
    customerName: 'Jennifer Williams',
    content:
      'I was impressed by the attention to detail. The cleaners were friendly and respectful of my space. Definitely will use again!',
    rating: 5,
  },
  {
    customerName: 'Robert Thompson',
    content:
      'Great experience from booking to completion. The team was efficient and professional. Highly satisfied with the service.',
    rating: 5,
  },
];

async function seed() {
  try {
    console.log('🌱 Starting database seed...');

    // Create or update pricing config
    await db.pricingConfig.upsert({
      where: { id: 'default' },
      update: {
        configJson: JSON.stringify(DEFAULT_PRICING_CONFIG),
        updatedAt: new Date(),
      },
      create: {
        id: 'default',
        configJson: JSON.stringify(DEFAULT_PRICING_CONFIG),
      },
    });

    console.log('✓ Pricing config initialized');

    // Create testimonials
    for (const testimonial of testimonials) {
      await db.testimonial.create({
        data: testimonial,
      });
    }

    console.log(`✓ Created ${testimonials.length} testimonials`);

    console.log('🎉 Database seed completed successfully!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  } finally {
    await db.$disconnect();
  }
}

seed();
