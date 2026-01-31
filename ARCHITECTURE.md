# ProLance Lite - Project Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     ProLance Lite Platform                   │
│                                                              │
│  Landing Page → Authentication → Role-Based Dashboards       │
└─────────────────────────────────────────────────────────────┘
```

## User Flow Diagram

```
                    START
                      │
                      ▼
              ┌───────────────┐
              │  Landing Page │
              │  (index.js)   │
              └───────┬───────┘
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
    ┌──────────┐           ┌──────────┐
    │  Login   │           │  Signup  │
    │ (login.js)│           │(signup.js)│
    └────┬─────┘           └────┬─────┘
         │                      │
         └──────────┬───────────┘
                    │
            Authentication
            (AuthContext)
                    │
         ┌──────────┼──────────┐
         │          │          │
         ▼          ▼          ▼
    ┌────────┐ ┌────────┐ ┌────────┐
    │ Client │ │Freelancer│ │ Admin │
    │Dashboard│ │Dashboard│ │Dashboard│
    └────────┘ └────────┘ └────────┘
```

## Component Hierarchy

```
App (_app.js)
├── ThemeProvider (ThemeContext)
│   └── AuthProvider (AuthContext)
│       └── Page Component
│           ├── Sidebar (if dashboard)
│           └── Main Content
│               ├── Header
│               ├── Stats Grid
│               ├── Content Sections
│               └── Quick Actions
```

## File Structure Tree

```
prolanceNew/
│
├── 📁 .github/
│   └── copilot-instructions.md
│
├── 📁 components/
│   └── Sidebar.js                    ← Reusable sidebar navigation
│
├── 📁 context/
│   ├── AuthContext.js                ← User authentication state
│   └── ThemeContext.js               ← Dark/light theme management
│
├── 📁 lib/
│   ├── db.js                         ← MySQL connection
│   ├── dbInit.js                     ← Create database tables
│   └── seed.js                       ← Sample data generator
│
├── 📁 pages/
│   ├── _app.js                       ← App wrapper with providers
│   ├── _document.js                  ← HTML document wrapper
│   ├── index.js                      ← 🏠 Landing page
│   ├── login.js                      ← 🔐 Login page
│   ├── signup.js                     ← ✍️ Signup page
│   │
│   ├── 📁 client/                    ← Client-specific pages
│   │   └── dashboard.js              ← 💼 Client dashboard
│   │
│   ├── 📁 freelancer/                ← Freelancer-specific pages
│   │   └── dashboard.js              ← 💻 Freelancer dashboard
│   │
│   └── 📁 admin/                     ← Admin-specific pages
│       └── dashboard.js              ← 👨‍💼 Admin dashboard
│
├── 📁 styles/
│   ├── globals.css                   ← Global styles + Tailwind
│   ├── theme.css                     ← CSS variables (colors)
│   ├── Landing.module.css            ← Landing page styles
│   ├── Login.module.css              ← Login page styles
│   ├── Signup.module.css             ← Signup page styles
│   ├── Dashboard.module.css          ← Dashboard styles
│   └── Sidebar.module.css            ← Sidebar styles
│
├── 📁 public/                        ← Static assets
│
├── 📄 Configuration Files
│   ├── package.json                  ← Dependencies & scripts
│   ├── next.config.js                ← Next.js configuration
│   ├── tailwind.config.js            ← Tailwind CSS config
│   ├── postcss.config.js             ← PostCSS configuration
│   ├── .env.local                    ← Environment variables
│   ├── .env.example                  ← Environment template
│   └── .gitignore                    ← Git ignore rules
│
└── 📄 Documentation
    ├── README.md                     ← Project overview
    ├── SETUP.md                      ← Setup instructions
    ├── QUICKSTART.md                 ← Quick reference
    ├── CHECKLIST.md                  ← Setup checklist
    └── ARCHITECTURE.md               ← This file
```

## Database Schema

```
┌──────────────┐
│    users     │
├──────────────┤
│ id (PK)      │
│ name         │
│ email        │
│ password     │
│ role         │ → 'client', 'freelancer', 'admin'
└──────┬───────┘
       │
       ├─────────────────────────────┬──────────────────┐
       │                             │                  │
       ▼                             ▼                  ▼
┌──────────────┐           ┌──────────────┐   ┌──────────────┐
│freelancer_   │           │client_       │   │   messages   │
│profiles      │           │profiles      │   │              │
├──────────────┤           ├──────────────┤   ├──────────────┤
│ id (PK)      │           │ id (PK)      │   │ id (PK)      │
│ user_id (FK) │           │ user_id (FK) │   │ sender_id    │
│ skills       │           │ company_name │   │ recipient_id │
│ hourly_rate  │           │ payment_     │   │ message      │
│ rating       │           │ method       │   │ project_id   │
└──────────────┘           └──────┬───────┘   └──────────────┘
                                  │
                                  │
                                  ▼
                           ┌──────────────┐
                           │    jobs      │
                           ├──────────────┤
                           │ id (PK)      │
                           │ client_id    │
                           │ title        │
                           │ description  │
                           │ budget       │
                           │ status       │
                           └──────┬───────┘
                                  │
                     ┌────────────┴────────────┐
                     │                         │
                     ▼                         ▼
              ┌──────────────┐         ┌──────────────┐
              │  proposals   │         │   projects   │
              ├──────────────┤         ├──────────────┤
              │ id (PK)      │         │ id (PK)      │
              │ job_id (FK)  │         │ job_id (FK)  │
              │ freelancer_id│         │ freelancer_id│
              │ bid_amount   │         │ client_id    │
              │ status       │         │ status       │
              └──────────────┘         └──────┬───────┘
                                              │
                                 ┌────────────┴────────────┐
                                 │                         │
                                 ▼                         ▼
                          ┌──────────────┐         ┌──────────────┐
                          │ submissions  │         │   payments   │
                          ├──────────────┤         ├──────────────┤
                          │ id (PK)      │         │ id (PK)      │
                          │ project_id   │         │ project_id   │
                          │ file_path    │         │ amount       │
                          │ status       │         │ status       │
                          └──────────────┘         └──────────────┘
                                                           │
                                                           ▼
                                                    ┌──────────────┐
                                                    │   reviews    │
                                                    ├──────────────┤
                                                    │ id (PK)      │
                                                    │ project_id   │
                                                    │ rating       │
                                                    │ comment      │
                                                    └──────────────┘
```

## State Management

```
┌─────────────────────────────────────────────┐
│          Application State                   │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────────┐    ┌──────────────┐     │
│  │ AuthContext  │    │ThemeContext  │     │
│  ├──────────────┤    ├──────────────┤     │
│  │ • user       │    │ • isDark     │     │
│  │ • isLoggedIn │    │ • toggleTheme│     │
│  │ • login()    │    │ • mounted    │     │
│  │ • logout()   │    └──────────────┘     │
│  └──────────────┘                          │
│         │                                  │
│         ▼                                  │
│  localStorage                              │
│  • user data                               │
│  • theme preference                        │
└─────────────────────────────────────────────┘
```

## Styling Architecture

```
┌─────────────────────────────────────────────┐
│            Styling System                    │
├─────────────────────────────────────────────┤
│                                             │
│  1. CSS Variables (theme.css)              │
│     └─ Light/Dark mode colors              │
│                                             │
│  2. Global Styles (globals.css)            │
│     ├─ Tailwind directives                 │
│     ├─ Base resets                         │
│     └─ Global animations                   │
│                                             │
│  3. Tailwind Config (tailwind.config.js)   │
│     ├─ Custom colors                       │
│     ├─ Custom animations                   │
│     └─ Responsive breakpoints              │
│                                             │
│  4. CSS Modules (*.module.css)             │
│     └─ Component-scoped styles             │
│                                             │
└─────────────────────────────────────────────┘
```

## Theme System Flow

```
User clicks theme toggle
         │
         ▼
ThemeContext.toggleTheme()
         │
         ▼
Update isDark state
         │
         ▼
useEffect triggers
         │
         ▼
Update document.documentElement
         │
    ┌────┴────┐
    │         │
    ▼         ▼
Add/Remove  Update
CSS classes localStorage
    │
    ▼
CSS variables update
    │
    ▼
All components re-render
with new colors
```

## Authentication Flow

```
User enters credentials
         │
         ▼
Form submission
         │
         ▼
AuthContext.login(userData)
         │
    ┌────┴────┐
    │         │
    ▼         ▼
Update state Save to
             localStorage
    │
    ▼
Router.push() to dashboard
         │
    ┌────┴────┬────────┐
    │         │        │
    ▼         ▼        ▼
Client  Freelancer  Admin
Dashboard Dashboard Dashboard
```

## Responsive Behavior

```
Screen Size          Behavior
───────────────────────────────────────
> 768px             ┌────────┬──────────┐
Desktop             │Sidebar │  Content │
                    │(full)  │          │
                    └────────┴──────────┘

< 768px             ┌──────────────────┐
Tablet/Mobile       │    Content       │
                    │                  │
                    └──────────────────┘
                    Sidebar hidden
                    Hamburger menu visible

Click Hamburger     ┌────────┬─────────┐
                    │Sidebar │ Content │
                    │(overlay│ (dimmed)│
                    └────────┴─────────┘
```

## Data Flow

```
Component needs data
         │
         ▼
Check Context/State
         │
    ┌────┴────┐
    │         │
    ▼         ▼
  Found    Not Found
    │         │
    │         ▼
    │    Mock Data
    │    (for now)
    │         │
    └────┬────┘
         │
         ▼
    Render UI
         │
         ▼
User interacts
         │
         ▼
Update State
         │
         ▼
Re-render
```

## Build Process

```
npm run dev
     │
     ▼
Next.js starts
     │
     ├─→ Compile pages
     ├─→ Process Tailwind
     ├─→ Bundle components
     └─→ Start dev server
           │
           ▼
     Localhost:3000
           │
           ├─→ Hot reload on changes
           └─→ Show in browser
```

## Color Palette Distribution

```
┌─────────────────────────────────────┐
│     Purple → Green Gradient          │
├─────────────────────────────────────┤
│                                     │
│  #bb92d5 → Primary buttons          │
│  #c392ce → Headers, links           │
│  #cc92c6 → Hover states             │
│  #d492bf → Accents                  │
│  #dc91b8 → Highlights               │
│  #dc98b2 → Secondary actions        │
│  #d3a6ad → Borders                  │
│  #c9b4a8 → Backgrounds              │
│  #bec0a2 → Muted elements           │
│  #b0cd9c → Success, earnings        │
│                                     │
└─────────────────────────────────────┘
```

## Key Technologies

```
┌────────────────────────────────────────┐
│         Frontend Stack                  │
├────────────────────────────────────────┤
│  React 18         Component library    │
│  Next.js 14       Framework            │
│  Tailwind CSS     Utility-first CSS    │
│  CSS Modules      Scoped styling       │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│         Backend Stack                   │
├────────────────────────────────────────┤
│  MySQL            Database             │
│  Raw SQL          Query language       │
│  Node.js          Runtime              │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│         State Management                │
├────────────────────────────────────────┤
│  React Context    Global state         │
│  localStorage     Persistence          │
│  Hooks            State logic          │
└────────────────────────────────────────┘
```

## Performance Optimization

```
┌────────────────────────────────────────┐
│     Next.js Optimizations              │
├────────────────────────────────────────┤
│  • Automatic code splitting            │
│  • Image optimization                  │
│  • Font optimization                   │
│  • CSS optimization                    │
│  • Fast refresh (hot reload)           │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│     CSS Optimizations                  │
├────────────────────────────────────────┤
│  • CSS Modules (no conflicts)          │
│  • Tailwind purging                    │
│  • CSS variables (runtime theming)     │
│  • Minimal custom CSS                  │
└────────────────────────────────────────┘
```

## Security Considerations

```
Current Implementation (Demo):
├─ Passwords stored as plain text
├─ No input validation
├─ No CSRF protection
└─ Client-side only auth

Production Requirements:
├─ Hash passwords (bcrypt)
├─ Validate all inputs
├─ Implement CSRF tokens
├─ Server-side session management
├─ Rate limiting
└─ XSS protection
```

---

This architecture supports:
✅ Scalability - Modular design
✅ Maintainability - Clear separation
✅ Extensibility - Easy to add features
✅ Testability - Isolated components
✅ Performance - Optimized rendering
