# SparkleNest Cleaning Website - Setup Guide

## ✅ What's Been Built

A complete, production-ready cleaning business booking website with:

### 🎯 Core Features
- **Real-time pricing calculator** that updates as users select options
- **8-step booking wizard** with progress tracking and price summary
- **Server-side price validation** to prevent tampering
- **Admin dashboard** with booking management
- **Email notifications** for customers and admins
- **Complete marketing website** with home, services, pricing, FAQ, contact pages

### 📊 Pages Implemented
- `/` - Home page with testimonials
- `/services` - Detailed service descriptions
- `/pricing` - Pricing explanation and mini calculator
- `/book` - Multi-step booking wizard
- `/book/confirmation` - Booking confirmation with calendar download
- `/faq` - 20+ frequently asked questions
- `/contact` - Contact page
- `/admin` - Admin dashboard (password protected)
- `/admin/login` - Admin login

### 💾 Database
- SQLite with Prisma ORM
- Models for Bookings, PricingConfig, Testimonials
- Auto-generated migrations

## 🚀 Getting Started (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env.local
```

Edit `.env.local` and set:
- `ADMIN_PASSWORD=your-secure-password` (change from default)
- Other variables as needed (optional for MVP)

### 3. Initialize Database
```bash
npm run db:push
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```

### 5. Open in Browser
- Homepage: http://localhost:3000
- Booking: http://localhost:3000/book
- Admin: http://localhost:3000/admin/login

## 🎮 Testing the Website

### Try the Booking Flow
1. Click "Book a Cleaning" on home page
2. Select service type (Standard/Deep/Move-Out)
3. Adjust square footage (slider)
4. Add bedrooms and bathrooms
5. Select spaces to clean (kitchen, living room, etc.)
6. Add optional add-ons (oven, windows, etc.)
7. Choose frequency (one-time, weekly, etc.)
8. Select date and time
9. Enter contact information
10. Review and confirm booking

**Note:** Price updates in real-time as you make selections!

### Try the Admin Dashboard
1. Go to http://localhost:3000/admin/login
2. Enter password from your `.env.local`
3. View all bookings
4. Click on a booking to see details
5. Change booking status or download calendar event

## 💰 Pricing Configuration

### Default Pricing Tiers
- 0-1,000 sqft: $150 base
- 1,001-2,000 sqft: $250 base
- 2,001-3,000 sqft: $350 base
- 3,001-5,000 sqft: $500 base
- 5,001+ sqft: $700 base

### Service Multipliers
- Standard: 1x
- Deep: 1.5x
- Move-Out: 1.8x

### Customizing Pricing
Edit `lib/pricing/schema.ts`:

```typescript
export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  sqftTiers: [
    { min: 0, max: 1000, basePrice: 150 },  // Change basePrice
    // ...
  ],
  // ...
}
```

## 📧 Email Setup

### Development (Mock Provider - Default)
Emails are logged to console. No setup needed!

### Production (Resend)
1. Sign up at https://resend.com
2. Get API key
3. Update `.env.local`:
   ```
   EMAIL_PROVIDER=resend
   RESEND_API_KEY=your_key_here
   ```

## 🧪 Running Tests

```bash
npm test
```

Tests include 8+ pricing calculation cases.

## 📦 What's Included

```
Complete Next.js Application:
✅ Frontend: React 19 + TypeScript + Tailwind CSS
✅ Backend: Next.js API routes
✅ Database: SQLite + Prisma ORM
✅ Forms: React Hook Form + Zod validation
✅ Email: Abstract provider (mock + Resend)
✅ Tests: Vitest + test cases
✅ Pricing Engine: Server-side validated
✅ Admin Dashboard: Password protected
✅ Documentation: Comprehensive README
```

## 🔐 Security

The website includes:
- ✓ Form validation with Zod
- ✓ Server-side price recalculation (prevents tampering)
- ✓ Admin password protection
- ✓ Secure HTTP-only cookies
- ✓ Environment variable management
- ✓ Input sanitization

## 🚢 Deploying to Production

### Option 1: Vercel (Recommended)

```bash
# Push to GitHub
git push

# Connect on vercel.com
# Add environment variables in Vercel dashboard:
DATABASE_URL=your_database_url
ADMIN_PASSWORD=your_password
# ...

# Deploy automatically on push
```

### Option 2: Other Platforms

The app works with any Node.js hosting:
- Heroku
- Railway
- Render
- AWS
- Google Cloud
- DigitalOcean App Platform

**Important:** Use a managed database instead of SQLite for production.

## 🎨 Customization

### Change Business Name
Edit throughout the codebase (search for "SparkleNest")

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: { /* your colors */ }
}
```

### Add/Remove Services
Edit `app/services/page.tsx` and pricing config

### Update Content
- Testimonials: `scripts/seed.ts`
- FAQ: `app/faq/page.tsx`
- Home page: `app/page.tsx`
- Services: `app/services/page.tsx`

## 📞 Support

### Common Issues

**Q: Database not found?**
A: Run `npm run db:push` to create/migrate

**Q: Admin login not working?**
A: Check `ADMIN_PASSWORD` in `.env.local`

**Q: Prices not calculating?**
A: Ensure pricing config in `lib/pricing/schema.ts` is valid

**Q: Emails not sending?**
A: In development, they're logged to console. Set `EMAIL_PROVIDER=resend` for production.

## 📚 Key Files to Know

- `lib/pricing/calculator.ts` - Price calculation logic
- `lib/pricing/schema.ts` - Pricing configuration
- `app/components/booking/wizard.tsx` - Booking form
- `app/api/bookings/create/route.ts` - Booking creation
- `prisma/schema.prisma` - Database schema
- `app/admin/page.tsx` - Admin dashboard

## ✨ Next Steps

1. **Customize pricing** to match your business
2. **Update content** with your business info
3. **Add team members** or more services
4. **Setup Resend** for production emails
5. **Deploy to Vercel**
6. **Setup domain** and SSL

## 🎉 You're Ready!

The website is fully functional and ready to use. Start with local development, test the booking flow, customize pricing, then deploy to production.

Good luck with your cleaning business! 🧹✨

---

Built with ❤️ for SparkleNest Cleaning
