# 🎓 SkillSphere - Online Learning Platform

A modern online learning platform built with Next.js where users can explore courses, watch lessons, and enroll in skill-based programs like Web Development, Design, Marketing, and more.

## 🚀 Live URL

[Live Demo](https://skillsphere.vercel.app) (Coming Soon)

## ✨ Key Features

- **🏠 Home Page** - Hero slider with Swiper.js, popular courses, trending courses, learning tips, and top instructors
- **📚 All Courses** - Browse all courses with search functionality by title
- **📖 Course Details** - Protected route with full course info, curriculum, and enrollment
- **🔐 Authentication** - Email/password login & registration with Google OAuth via BetterAuth
- **👤 My Profile** - View and update profile information (name & photo URL)
- **🔒 Protected Routes** - Course details and profile pages require authentication
- **📱 Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- **💬 Toast Notifications** - User-friendly feedback for all actions
- **⏳ Loading States** - Smooth loading indicators during data fetching
- **🚫 404 Page** - Custom not-found page

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Authentication**: BetterAuth with SQLite (email/password + Google OAuth)
- **UI Components**: Swiper.js (sliders), React Hot Toast (notifications)
- **Language**: TypeScript

## 📦 NPM Packages Used

| Package | Purpose |
|---------|---------|
| `next` | React framework with App Router |
| `tailwindcss` | Utility-first CSS framework |
| `better-auth` | Authentication framework (email/password + social) |
| `better-sqlite3` | SQLite database for BetterAuth |
| `swiper` | Touch-enabled hero slider |
| `react-hot-toast` | Toast notifications |
| `@tailwindcss/postcss` | PostCSS plugin for Tailwind v4 |

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/auth/[...all]/  # BetterAuth API route handler
│   ├── courses/            # All courses + course details
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── my-profile/         # Profile + update profile
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Home page
│   └── not-found.tsx       # 404 page
├── components/             # Reusable components
│   ├── Navbar.tsx          # Navigation (auth-aware)
│   ├── Footer.tsx          # Site footer
│   ├── AuthGuard.tsx       # Route protection wrapper
│   └── Loader.tsx          # Loading spinner
└── lib/                    # Utilities & data
    ├── auth.ts             # BetterAuth server instance
    ├── auth-client.ts      # BetterAuth client instance
    └── course-data.ts      # Course & instructor data
```

## 🧪 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/skillsphere.git
cd skillsphere

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Generate & apply BetterAuth database
npx auth@latest generate
npx auth@latest migrate

# Run development server
npm run dev
```

### Environment Variables

```env
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

## 🌐 Deployment

Deploy on [Vercel](https://vercel.com) for the best experience:

1. Push your code to GitHub
2. Import the repository on Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

> **Note**: The SQLite database (better-sqlite3) works in serverless functions on Vercel. For production, consider migrating to PostgreSQL.

## 📝 License

MIT
