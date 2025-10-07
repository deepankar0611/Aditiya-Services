# Aditya Services - Solar Panel Installation Website

A comprehensi```md file="README.md"
# Aditya Services - Solar Panel Installation Website

A comprehensive, production-ready marketing and lead generation website for Aditya Services, a solar panel installation company in India. Built with Next.js 14, TypeScript, and modern web technologies.

## 🚀 Features

- **Multi-language Support**: English and Hindi with next-intl
- **Solar Calculator**: Interactive tool for savings calculation
- **Lead Management**: Complete CRM with database integration
- **Government Subsidy Info**: Detailed subsidy and loan information
- **SEO Optimized**: Comprehensive SEO with structured data
- **Performance Optimized**: Lighthouse-optimized with Core Web Vitals
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Accessibility**: WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Database**: Neon PostgreSQL
- **Internationalization**: next-intl
- **Analytics**: Vercel Analytics + Speed Insights
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Neon database account
- Vercel account (for deployment)

## 🔧 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd aditya-solar-website
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   Fill in the required environment variables (see Environment Variables section).

4. **Set up the database**
   \`\`\`bash
   # Run the database setup script
   npm run db:setup
   \`\`\`

5. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🌍 Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Database (Neon)
DATABASE_URL="postgresql://username:password@host/database?sslmode=require"
POSTGRES_URL="postgresql://username:password@host/database?sslmode=require"
POSTGRES_PRISMA_URL="postgresql://username:password@host/database?sslmode=require&pgbouncer=true&connect_timeout=15"
POSTGRES_URL_NON_POOLING="postgresql://username:password@host/database?sslmode=require"

# Optional: Analytics & Monitoring
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID="G-XXXXXXXXXX"
SENTRY_DSN="https://your-sentry-dsn"

# Optional: Email Integration
RESEND_API_KEY="re_xxxxxxxxxx"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Optional: WhatsApp Integration
WHATSAPP_PHONE_NUMBER="+919876543210"
\`\`\`

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js App Router
│   ├── [locale]/          # Internationalized routes
│   │   ├── page.tsx       # Homepage
│   │   ├── calculator/    # Solar calculator
│   │   ├── contact/       # Contact forms
│   │   ├── subsidy/       # Subsidy information
│   │   ├── loans/         # Loan information
│   │   ├── solutions/     # Product catalog
│   │   └── about/         # About page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Custom components
├── lib/                  # Utility functions
│   ├── actions.ts        # Server actions
│   ├── database.ts       # Database operations
│   ├── calc.ts          # Calculator logic
│   └── assumptions.ts    # Calculation assumptions
├── messages/             # Internationalization
│   ├── en.json          # English translations
│   └── hi.json          # Hindi translations
├── data/                # Static data
│   ├── products.json    # Product information
│   ├── subsidy.json     # Subsidy data
│   └── loans.json       # Loan options
├── scripts/             # Database scripts
└── public/              # Static assets
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
   \`\`\`bash
   npm i -g vercel
   vercel
   \`\`\`

2. **Set environment variables in Vercel dashboard**
   - Go to your project settings
   - Add all environment variables from `.env.example`

3. **Deploy**
   \`\`\`bash
   vercel --prod
   \`\`\`

### Manual Deployment

1. **Build the project**
   \`\`\`bash
   npm run build
   \`\`\`

2. **Start the production server**
   \`\`\`bash
   npm start
   \`\`\`

## 📊 Database Setup

The project uses Neon PostgreSQL. Run the setup script to create required tables:

\`\`\`bash
# This will create:
# - leads table (contact form submissions)
# - calculator_results table (calculator data)
# - Proper indexes for performance
npm run db:setup
\`\`\`

## 🌐 Internationalization

The website supports English and Hindi:

- **English**: `/en/*` routes
- **Hindi**: `/hi/*` routes
- **Auto-detection**: Based on browser language
- **Manual switching**: Language switcher in header

To add a new language:
1. Create `messages/{locale}.json`
2. Add locale to `i18n.js`
3. Update `middleware.ts`

## 🎨 Customization

### Colors & Branding
Edit `app/globals.css` to customize the color scheme:
\`\`\`css
@theme inline {
  --color-primary: #1e40af;      /* Deep blue */
  --color-secondary: #f59e0b;    /* Solar amber */
  /* ... other colors */
}
\`\`\`

### Content
- **Products**: Edit `data/products.json`
- **Subsidy Info**: Edit `data/subsidy.json`
- **Loan Options**: Edit `data/loans.json`
- **Calculator Logic**: Edit `lib/calc.ts` and `lib/assumptions.ts`

## 📈 Analytics & Monitoring

- **Vercel Analytics**: Built-in page views and performance
- **Speed Insights**: Core Web Vitals monitoring
- **Error Tracking**: Add Sentry for production error monitoring
- **Form Analytics**: Lead conversion tracking in database

## 🔒 Security

- **Input Validation**: All forms use server-side validation
- **SQL Injection Protection**: Parameterized queries with Neon
- **Rate Limiting**: Implement rate limiting for production
- **HTTPS**: Enforced in production
- **Environment Variables**: Sensitive data in environment variables

## 🧪 Testing

\`\`\`bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build test
npm run build
\`\`\`

## 📱 PWA Features

The website includes Progressive Web App features:
- **Installable**: Can be installed on mobile devices
- **Offline Support**: Basic offline functionality
- **App Icons**: Custom icons for different devices
- **Manifest**: Web app manifest for native-like experience

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check DATABASE_URL in environment variables
   - Ensure Neon database is accessible
   - Verify connection string format

2. **Build Errors**
   - Clear `.next` folder: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npm run type-check`

3. **Internationalization Issues**
   - Verify locale files in `messages/` directory
   - Check middleware configuration
   - Ensure all translation keys exist

### Performance Issues

1. **Slow Loading**
   - Check image optimization settings
   - Verify Vercel deployment region
   - Monitor Core Web Vitals in Speed Insights

2. **Database Slow Queries**
   - Check database indexes
   - Monitor query performance in Neon dashboard
   - Consider connection pooling

## 📞 Support

For technical support or questions:
- **Email**: tech@adityaservices.in
- **Documentation**: Check this README and inline code comments
- **Issues**: Create GitHub issues for bugs or feature requests

## 📄 License

This project is proprietary software for Aditya Services. All rights reserved.

---

**Built with ❤️ for sustainable energy in India**
