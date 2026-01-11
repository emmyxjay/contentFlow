# SparkleNest Cleaning - Modern Booking Website

A production-ready, modern website for a residential cleaning business with real-time pricing and online booking flow. Built with Next.js, TypeScript, Tailwind CSS, Prisma, and SQLite.

## ✨ Features

### Marketing Site
- Compelling home page with trust indicators and testimonials
- Detailed services page with pricing explanations
- FAQ section with 20+ questions  
- Pricing page with mini calculator and example pricing
- Contact page with multiple contact options

### 🧹 Booking System
- **8-step booking wizard** with progress tracking
- **Real-time price calculation** as users select options
- **Live price summary sidebar** (sticky on mobile)
- Support for multiple service types (Standard, Deep, Move-Out)
- Customizable spaces and add-ons
- Frequency discounts (weekly, biweekly, monthly)
- Date/time scheduling with availability validation
- Contact information collection

### 💰 Dynamic Pricing Engine
- Base pricing by square footage tier
- Service type multipliers (1x, 1.5x, 1.8x)
- Per-space fees
- Bedroom and bathroom adjustments
- Add-on pricing
- Frequency-based discounts
- Minimum charge and travel fees
- **Server-side price validation** (prevents tampering)
- Estimated duration calculation

### 📧 Email Notifications
- Customer booking confirmation emails
- Admin notification emails
- Abstract email provider (mock + Resend integration)
- HTML email templates

### 🔐 Admin Dashboard
- Simple password-protected admin login
- View all bookings with filtering and search
- Booking detail view
- Stats dashboard (total bookings, revenue, etc.)

### 🎨 User Experience
- Premium, clean design aesthetic
- Mobile-first responsive layout
- Excellent accessibility (ARIA labels, keyboard navigation)
- Form validation with helpful error messages
- Confirmation page with booking details
- Calendar event download (ICS format)

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router) + React 19 + TypeScript
- **UI**: Custom shadcn/ui-inspired components + Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Backend**: Next.js API routes
- **Database**: SQLite + Prisma ORM
- **Email**: Abstract provider (mock by default, Resend production)
- **Testing**: Vitest
- **Deployment**: Vercel-ready

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm/yarn/pnpm

### Installation

```bash
# Clone repository
git clone <repository-url>
cd contentFlow

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your settings

# Setup database
npm run db:push
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

### Environment Variables

**Required:**
- `DATABASE_URL` - SQLite path (default: `file:./prisma/dev.db`)
- `ADMIN_PASSWORD` - Admin login password
- `ADMIN_EMAIL` - Admin email for notifications

**Optional (Email):**
- `EMAIL_PROVIDER` - `"mock"` (default) or `"resend"`
- `RESEND_API_KEY` - Resend API key

**Optional (Payments):**
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe public key
- `STRIPE_SECRET_KEY` - Stripe secret key

### Default Pricing

**Service Types:**
- Standard: 1x
- Deep: 1.5x
- Move-Out: 1.8x

**Square Footage Tiers:**
- 0-1,000 sqft: $150
- 1,001-2,000 sqft: $250
- 2,001-3,000 sqft: $350
- 3,001-5,000 sqft: $500
- 5,001+ sqft: $700

**Add-ons:** Oven ($40), Fridge ($30), Windows ($35), Pet Hair ($35), etc.

**Frequency Discounts:**
- Weekly: 15%
- Biweekly: 10%
- Monthly: 5%

**Other:** Bedroom $30, Bathroom $25, Travel $15, Min $100

Edit `lib/pricing/schema.ts` to customize pricing.

## 📄 Pages & Routes

### Public
- `/` - Home
- `/services` - Services overview
- `/pricing` - Pricing & mini calculator
- `/book` - Booking wizard
- `/book/confirmation` - Confirmation
- `/faq` - FAQ
- `/contact` - Contact

### Admin
- `/admin/login` - Login
- `/admin` - Dashboard

### API
- `POST /api/bookings/create` - Create booking
- `GET /api/bookings/[id]` - Get booking
- `GET /api/bookings/[id]/ics` - Calendar event
- `GET /api/admin/bookings` - All bookings

## 🧪 Testing

```bash
npm test
```

Includes 8+ pricing calculation test cases.

## 🎯 Key Features Explained

### Real-Time Pricing
As users fill out the booking form, the price updates instantly using the same calculation engine used server-side. No surprises at checkout.

### Server-Side Price Validation
When booking is submitted, the server recalculates the price from scratch and validates it matches the client's amount (within 1% tolerance). This prevents price tampering.

### Responsive Booking Wizard
- Progress bar shows current step
- Step indicators at top (clickable for backward navigation)
- Price summary sidebar (sticky on mobile)
- Validation prevents proceeding without required fields

### Admin Dashboard
Simple single-password auth for MVP. View all bookings with:
- Search by name/email/ID
- Filter by status
- Sort by date/amount
- Quick stats (total, revenue, etc.)

## 📦 Project Structure

```
contentFlow/
├── app/
│   ├── api/                 # API routes
│   ├── components/          # React components
│   │   ├── ui/             # Base UI components
│   │   ├── booking/        # Booking wizard components
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── (pages)/            # Page routes
│   ├── admin/              # Admin pages
│   ├── book/               # Booking pages
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   ├── pricing/
│   │   ├── schema.ts       # Pricing config & types
│   │   ├── calculator.ts   # Pricing logic
│   │   └── calculator.test.ts
│   ├── email/
│   │   ├── index.ts
│   │   ├── types.ts
│   │   └── providers/
│   ├── db.ts               # Prisma client
│   └── utils.ts
├── prisma/
│   └── schema.prisma       # Database schema
├── scripts/
│   └── seed.ts             # Database seeder
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── .env.example
└── README.md
```

## 🚢 Deployment

### Vercel Deployment

1. Push to GitHub
2. Connect on vercel.com
3. Add environment variables
4. Deploy automatically

**For production:** Use managed database instead of SQLite.

## 🔒 Security

- ✓ Form validation (Zod)
- ✓ Server-side price validation
- ✓ Password-protected admin
- ✓ Secure cookies
- ✓ Environment variable management
- ✓ Input sanitization

## 📚 Usage Examples

### Adding New Add-On

Edit `lib/pricing/schema.ts`:

```typescript
addOnFees: {
  // ...existing...
  new_addon: { 
    name: 'New Addon',
    price: 50,
    estimatedMinutes: 30 
  },
}
```

### Changing Pricing Tiers

Edit `lib/pricing/schema.ts`:

```typescript
sqftTiers: [
  { min: 0, max: 1500, basePrice: 200 },  // Changed
  // ...rest...
]
```

### Adding Email Integration

1. Set up Resend account
2. Update `.env.local`:
   ```
   EMAIL_PROVIDER="resend"
   RESEND_API_KEY="re_xxx"
   ```
3. Deploy

## 🆘 Support

For issues or feature requests, contact development team.

---

**Built with ❤️ for SparkleNest Cleaning**

Last updated: 2024
