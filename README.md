# NLRI College Website

A production-grade Next.js 15 application integrated with Directus CMS for a complete college website solution.

## 🚀 Features

- ✅ **Next.js 15** with App Router and React Server Components
- ✅ **TypeScript** for type safety
- ✅ **Directus CMS** integration with JWT authentication
- ✅ **TailwindCSS** + **shadcn/ui** for beautiful UI components
- ✅ **Dark/Light Mode** with next-themes
- ✅ **Role-Based Access Control** (Admin, Editor, Student)
- ✅ **Enterprise-Level SEO** with metadata, Open Graph, and JSON-LD
- ✅ **Responsive Design** mobile-first approach
- ✅ **Error Handling** with custom error pages
- ✅ **Performance Optimized** with ISR and image optimization
- ✅ **Testing Setup** with Jest and Testing Library

## 📁 Project Structure

```
nlri_app/
├── app/                          # Next.js App Router
│   ├── (public)/                 # Public routes group
│   ├── about/                    # About page
│   ├── api/                      # API routes
│   │   └── auth/                 # Authentication endpoints
│   ├── auth/                     # Auth pages
│   │   └── login/                # Login page
│   ├── contact/                  # Contact page
│   ├── courses/                  # Courses listing
│   ├── dashboard/                # Role-based dashboards
│   │   ├── admin/                # Admin dashboard
│   │   ├── editor/               # Editor dashboard
│   │   └── student/              # Student dashboard
│   ├── error.tsx                 # Error boundary
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx             # 404 page
│   ├── page.tsx                  # Home page
│   ├── robots.ts                 # Robots.txt generator
│   └── sitemap.ts                # Sitemap generator
├── components/                   # React components
│   ├── sections/                 # Page sections
│   │   ├── about-section.tsx
│   │   ├── courses-section.tsx
│   │   ├── events-section.tsx
│   │   ├── faculty-section.tsx
│   │   ├── gallery-section.tsx
│   │   ├── hero.tsx
│   │   └── notices-section.tsx
│   ├── footer.tsx                # Footer component
│   ├── navbar.tsx                # Navigation bar
│   └── theme-toggle.tsx          # Dark/Light mode toggle
├── hooks/                        # Custom React hooks
│   └── use-auth.ts               # Authentication hook
├── lib/                          # Utility libraries
│   ├── auth/                     # Authentication logic
│   │   ├── client.ts             # Client-side auth
│   │   ├── server.ts             # Server-side auth
│   │   └── types.ts              # Auth types
│   ├── directus/                 # Directus integration
│   │   ├── client.ts             # Directus client with JWT
│   │   ├── queries.ts            # Data fetching functions
│   │   └── types.ts              # Directus schema types
│   ├── seo/                      # SEO utilities
│   │   ├── default-metadata.ts   # Default metadata
│   │   ├── meta.ts               # Metadata generators
│   │   └── schema.ts             # JSON-LD schema generators
│   ├── env.ts                    # Environment validation
│   ├── errors.ts                 # Error classes
│   ├── theme.ts                  # Theme configuration
│   └── utils.ts                  # Utility functions
├── packages/                     # Internal packages
│   └── ui/                       # UI component library
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── separator.tsx
│       ├── skeleton.tsx
│       ├── toast.tsx
│       ├── toaster.tsx
│       └── use-toast.ts
├── providers/                    # React providers
│   └── theme-provider.tsx        # Theme provider
├── styles/                       # Style files
│   ├── globals.css               # Global CSS
│   └── theme.css                 # Theme variables
├── .env.example                  # Environment variables template
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore file
├── .prettierrc                  # Prettier configuration
├── jest.config.js               # Jest configuration
├── jest.setup.js                # Jest setup
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.ts           # Tailwind configuration
└── tsconfig.json                # TypeScript configuration
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js 18+ and npm/yarn
- Directus instance (cloud or self-hosted)
- Directus credentials (email/password or static token)

### Step 1: Clone and Install

```powershell
# Navigate to the project directory
cd c:\Users\Admin\Documents\nlri_app

# Install dependencies
npm install
# or
npm install
```

### Step 2: Configure Environment Variables

```powershell
# Copy the example environment file
cp .env.example .env
```

Edit `.env` and add your Directus credentials:

```env
# Directus Configuration
NEXT_PUBLIC_DIRECTUS_URL=https://your-directus-instance.com
DIRECTUS_EMAIL=your-email@example.com
DIRECTUS_PASSWORD=your-password

# Optional: Use static token instead of email/password
# DIRECTUS_STATIC_TOKEN=your-static-token

# Project Configuration
DIRECTUS_PROJECT_NAME="NLRI College Website"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME="National Livelihood Resources Institute"

# Environment
NODE_ENV=development
```

### Step 3: Run Development Server

```powershell
npm run dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Directus Schema Setup

The application expects the following collections in Directus:

### Collections

1. **pages**
   - `id` (UUID)
   - `status` (String: published/draft/archived)
   - `title` (String)
   - `slug` (String, unique)
   - `content` (Text/Wysiwyg)
   - `meta_title` (String, optional)
   - `meta_description` (String, optional)
   - `featured_image` (File, optional)
   - `date_created` (DateTime)
   - `date_updated` (DateTime)

2. **courses**
   - `id` (UUID)
   - `status` (String: published/draft)
   - `title` (String)
   - `slug` (String, unique)
   - `description` (Text)
   - `duration` (String, optional)
   - `eligibility` (String, optional)
   - `fees` (String, optional)
   - `featured_image` (File, optional)
   - `category` (String, optional)

3. **faculty**
   - `id` (UUID)
   - `status` (String: published/draft)
   - `name` (String)
   - `designation` (String)
   - `department` (String, optional)
   - `email` (Email, optional)
   - `phone` (String, optional)
   - `image` (File, optional)
   - `bio` (Text, optional)
   - `sort` (Integer, optional)

4. **notices**
   - `id` (UUID)
   - `status` (String: published/draft)
   - `title` (String)
   - `content` (Text, optional)
   - `file` (File, optional)
   - `link` (String, optional)
   - `date_published` (DateTime)
   - `priority` (String: high/medium/low, optional)

5. **events**
   - `id` (UUID)
   - `status` (String: published/draft)
   - `title` (String)
   - `description` (Text)
   - `start_date` (DateTime)
   - `end_date` (DateTime, optional)
   - `location` (String, optional)
   - `image` (File, optional)
   - `registration_link` (String, optional)

6. **gallery**
   - `id` (UUID)
   - `status` (String: published/draft)
   - `title` (String)
   - `description` (Text, optional)
   - `image` (File, required)
   - `category` (String, optional)
   - `sort` (Integer, optional)

7. **settings**
   - `id` (String, default: "1")
   - `site_name` (String)
   - `site_tagline` (String, optional)
   - `contact_email` (Email, optional)
   - `contact_phone` (String, optional)
   - `address` (Text, optional)
   - Social media fields (optional)

## 🔐 Authentication System

### Email/Password Authentication

The app supports JWT authentication using Directus credentials:

```typescript
// Automatic JWT token generation and refresh
await authenticateDirectus()
```

### Role-Based Access

Three user roles are supported:

- **Admin**: Full access to all features
- **Editor**: Content management access
- **Student**: Student portal access

### Login Flow

1. Visit `/auth/login`
2. Select your role (Demo mode)
3. Get redirected to role-specific dashboard

## 🎨 Theming & Customization

### Changing Colors

Edit `tailwind.config.ts` and `styles/theme.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* Your primary color in HSL */
  --secondary: 210 40% 96.1%;
  /* ... other colors */
}
```

### Adding Components

Use shadcn/ui CLI to add more components:

```powershell
npx shadcn-ui@latest add [component-name]
```

Components will be added to `/packages/ui/`.

## 📈 SEO Best Practices

The application includes:

- ✅ Dynamic metadata generation
- ✅ Open Graph tags
- ✅ Twitter Card metadata
- ✅ JSON-LD structured data
- ✅ Automatic sitemap generation
- ✅ Robots.txt configuration
- ✅ Canonical URLs
- ✅ Semantic HTML

### Adding SEO to New Pages

```typescript
import { generatePageMetadata } from '@/lib/seo/meta'

export const metadata = generatePageMetadata(
  'Page Title',
  'Page description',
  {
    keywords: ['keyword1', 'keyword2'],
    image: '/og-image.jpg'
  }
)
```

## 🧪 Testing

```powershell
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test -- --coverage
```

## 🚀 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app works on any platform supporting Next.js:

- Netlify
- AWS Amplify
- Digital Ocean
- Railway
- Self-hosted with Docker

### Environment Variables for Production

Make sure to set all environment variables in your hosting platform:

```env
NEXT_PUBLIC_DIRECTUS_URL=https://your-directus-instance.com
DIRECTUS_EMAIL=your-email@example.com
DIRECTUS_PASSWORD=your-password
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME="Your College Name"
NODE_ENV=production
```

## 📝 Development Checklist

Before going to production:

- [ ] Configure all environment variables
- [ ] Set up Directus collections and permissions
- [ ] Add real content to Directus
- [ ] Replace placeholder images and logos
- [ ] Update contact information in Footer
- [ ] Test all pages and routes
- [ ] Run `npm run build` to check for errors
- [ ] Test authentication flow
- [ ] Verify SEO metadata on all pages
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Configure CORS in Directus for your domain

## 🔍 Troubleshooting

### Environment Variable Errors

If you see environment validation errors:

1. Ensure `.env` file exists
2. Check all required variables are set
3. Restart dev server after changing `.env`

### Directus Connection Issues

1. Verify Directus URL is correct and accessible
2. Check email/password or static token
3. Ensure Directus API is publicly accessible
4. Check CORS settings in Directus

### Build Errors

1. Run `npm run type-check` to find TypeScript errors
2. Run `npm run lint` to find ESLint issues
3. Clear `.next` folder and rebuild

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is created for educational purposes.

## 🆘 Support

For issues and questions:

- Check the documentation above
- Review Directus documentation
- Check Next.js documentation
- Open an issue on GitHub

---

**Built with ❤️ using Next.js 15, TypeScript, TailwindCSS, and Directus**
