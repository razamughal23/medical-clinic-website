# MediCare Clinic — Medical Website

A **modern, premium, fully responsive Medical Clinic Website** built with Next.js 15, React 19, Material UI v7, and CSS Modules.

## 🚀 Tech Stack

| Technology | Version |
|---|---|
| Next.js | 15 |
| React | 19 |
| Material UI (MUI) | v7 |
| Emotion | 11 |
| React Hook Form | 7 |
| Swiper.js | 11 |
| CSS Modules | Native |

## 📂 Project Structure

```
medical-clinic-website/
├── app/                        # Next.js App Router pages
│   ├── about/                  # About Us page
│   ├── appointment/            # Book Appointment page
│   ├── blog/                   # Blog listing + [slug] detail
│   ├── contact/                # Contact page
│   ├── departments/            # Departments listing
│   ├── doctors/                # Doctors listing + [slug] profile
│   ├── faq/                    # FAQ page
│   ├── gallery/                # Photo Gallery page
│   ├── privacy-policy/         # Privacy Policy
│   ├── services/               # Services listing + [slug] detail
│   ├── terms-conditions/       # Terms & Conditions
│   ├── testimonials/           # Testimonials page
│   ├── layout.js               # Root layout (Header, Footer, MUI Provider)
│   ├── page.js                 # Home page
│   ├── not-found.js            # 404 page
│   ├── error.js                # Error boundary
│   └── loading.js              # Loading state
├── components/
│   ├── common/                 # Shared layout components
│   │   ├── Header/             # Sticky nav with mega menu + mobile drawer
│   │   ├── Footer/             # Multi-column footer with newsletter
│   │   ├── TopBar/             # Contact info + social links bar
│   │   ├── Breadcrumb/         # Breadcrumb navigation
│   │   ├── PageBanner/         # Full-width page hero banner
│   │   ├── ScrollToTop/        # Floating scroll-to-top button
│   │   └── Loader/             # Animated loading spinner
│   ├── sections/               # Full-page section components
│   │   ├── Hero/               # Homepage hero with stats
│   │   ├── About/              # About section with awards
│   │   ├── Services/           # Services grid section
│   │   ├── Departments/        # Departments grid section
│   │   ├── Doctors/            # Doctors grid section
│   │   ├── Testimonials/       # Patient testimonials
│   │   ├── Stats/              # Statistics counters
│   │   ├── Blog/               # Blog preview section
│   │   ├── FAQ/                # Accordion FAQ section
│   │   ├── Gallery/            # Photo gallery with lightbox
│   │   ├── Contact/            # Contact form + map
│   │   └── CTA/                # Call-to-action section
│   └── ui/                     # Reusable UI components
│       ├── DoctorCard/         # Doctor profile card
│       ├── ServiceCard/        # Service card with icon
│       ├── DepartmentCard/     # Department card
│       ├── BlogCard/           # Blog post card
│       └── AppointmentForm/    # Full appointment booking form
├── constants/                  # Static data
│   ├── doctors.js              # Doctor profiles
│   ├── services.js             # Medical services
│   ├── departments.js          # Departments
│   ├── testimonials.js         # Patient testimonials
│   ├── blog.js                 # Blog posts with full content
│   ├── faq.js                  # FAQ items
│   ├── gallery.js              # Gallery images
│   └── navigation.js           # Nav links, social links, clinic info
├── context/
│   └── MuiProvider.js          # MUI + Emotion SSR provider
├── hooks/
│   └── useScrollToTop.js       # Custom scroll hook
├── styles/
│   └── theme.js                # MUI v7 theme configuration
├── utils/
│   └── helpers.js              # Utility functions
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── jsconfig.json               # Path aliases (@/)
├── next.config.mjs             # Next.js configuration
└── package.json
```

## 🌐 Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero, About, Stats, Services, Departments, Doctors, Testimonials, FAQ, Blog, CTA |
| About Us | `/about` | Mission, Values, Timeline, Stats, Testimonials |
| Doctors | `/doctors` | Searchable & filterable doctor listing |
| Doctor Profile | `/doctors/[slug]` | Full profile: bio, education, specializations, awards, availability |
| Services | `/services` | All medical services with cards |
| Service Detail | `/services/[slug]` | Full service description, features, related doctors |
| Departments | `/departments` | All departments with colored cards |
| Appointment | `/appointment` | Full booking form with validation |
| Testimonials | `/testimonials` | All patient reviews with ratings |
| Gallery | `/gallery` | Filterable photo gallery with lightbox |
| Blog | `/blog` | Searchable & filterable blog listing |
| Blog Detail | `/blog/[slug]` | Full article with author, tags, related posts |
| FAQ | `/faq` | Searchable, categorized accordion FAQ |
| Contact Us | `/contact` | Contact form + Google Maps embed |
| Privacy Policy | `/privacy-policy` | Full legal document |
| Terms & Conditions | `/terms-conditions` | Full legal document |
| 404 | `/not-found` | Custom error page |

## ✨ Features

- ✅ Fully Responsive (Mobile, Tablet, Laptop, Desktop)
- ✅ SEO Optimized with dynamic metadata per page
- ✅ Open Graph & Twitter Card meta tags
- ✅ Sitemap.xml & robots.txt
- ✅ App Router with `generateStaticParams` for dynamic routes
- ✅ Client-side search & filtering (Doctors, Blog, FAQ)
- ✅ Photo Gallery with lightbox viewer
- ✅ Appointment Booking Form with react-hook-form validation
- ✅ Contact Form with validation
- ✅ Newsletter Subscription UI
- ✅ Sticky Header with mobile drawer navigation
- ✅ Scroll-to-Top floating button
- ✅ Loading states & Error boundaries
- ✅ CSS Modules — one file per component/page
- ✅ MUI v7 Grid system
- ✅ Dark gradient CTA section
- ✅ Animated floating stat cards
- ✅ Hover micro-interactions throughout

## 🛠️ Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## 🏗️ Production Build

```bash
npm run build
npm start
```

## 🎨 Customization

- **Clinic Info:** Edit `constants/navigation.js` — name, address, phone, email, hours, Google Maps embed
- **Doctors:** Edit `constants/doctors.js` to add/update doctor profiles
- **Services:** Edit `constants/services.js`
- **Theme/Colors:** Edit `styles/theme.js` to change the primary color palette
- **Navigation:** Edit `NAV_LINKS` in `constants/navigation.js`

## 📝 License

MIT License — Free to use for personal and commercial projects.
