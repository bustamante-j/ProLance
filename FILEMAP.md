# 📂 ProLance Lite - Complete File Map

Quick navigation guide to all files in your project.

---

## 📚 Documentation Files (at root)

```
📄 README.md              - Main project overview and setup guide
📄 SETUP.md               - Detailed step-by-step setup instructions  
📄 QUICKSTART.md          - Quick reference for common tasks
📄 CHECKLIST.md           - Complete setup checklist
📄 ARCHITECTURE.md        - System architecture and diagrams
📄 PROJECT_SUMMARY.md     - Complete project summary
📄 COLORS.md              - Color palette guide and usage
📄 FILEMAP.md             - This file - navigation guide
```

**Start with:** `PROJECT_SUMMARY.md` for complete overview

---

## ⚙️ Configuration Files (at root)

```
📄 package.json           - Dependencies and npm scripts
📄 next.config.js         - Next.js configuration
📄 tailwind.config.js     - Tailwind CSS custom config (colors, animations)
📄 postcss.config.js      - PostCSS configuration
📄 .env.local             - Environment variables (your MySQL credentials)
📄 .env.example           - Environment template
📄 .gitignore             - Git ignore rules
```

**Most important:** `.env.local` (update your MySQL password here)

---

## 📁 pages/ - All Routes & Pages

### Root Pages
```
📄 _app.js                - App wrapper with Context providers
📄 _document.js           - HTML document structure
📄 index.js               - 🏠 Landing page (homepage)
📄 login.js               - 🔐 Login page
📄 signup.js              - ✍️ Signup/registration page
```

### 📁 pages/client/ - Client Dashboard
```
📄 dashboard.js           - 💼 Client main dashboard
                           (Post jobs, view proposals, track projects)
```

**Future pages you might add:**
- post-job.js (create new job)
- my-jobs.js (all posted jobs)
- proposals.js (view all proposals)
- projects.js (active projects)
- messages.js (chat with freelancers)
- payments.js (payment history)
- profile.js (edit profile)

### 📁 pages/freelancer/ - Freelancer Dashboard
```
📄 dashboard.js           - 💻 Freelancer main dashboard
                           (Find jobs, track work, view earnings)
```

**Future pages you might add:**
- browse-jobs.js (job listings)
- proposals.js (my proposals)
- projects.js (active projects)
- submissions.js (submit work)
- messages.js (chat with clients)
- earnings.js (earnings history)
- profile.js (edit profile)

### 📁 pages/admin/ - Admin Dashboard
```
📄 dashboard.js           - 👨‍💼 Admin main dashboard
                           (Manage users, monitor platform)
```

**Future pages you might add:**
- users.js (manage all users)
- jobs.js (view all jobs)
- projects.js (monitor projects)
- complaints.js (handle complaints)
- reports.js (platform analytics)
- settings.js (admin settings)

---

## 📁 components/ - Reusable Components

```
📄 Sidebar.js             - 🎯 Navigation sidebar
                           (Used in all dashboards)
                           - Role-specific navigation
                           - Collapsible design
                           - Theme toggle
                           - Logout button
```

**Future components you might add:**
- Header.js (page header)
- Footer.js (page footer)
- Card.js (reusable card)
- Button.js (reusable button)
- Modal.js (popup dialog)
- JobCard.js (job listing card)
- ProjectCard.js (project card)
- ProposalCard.js (proposal card)
- StatCard.js (statistics card)
- UserCard.js (user profile card)
- MessageBox.js (chat message)
- Notification.js (toast notification)
- LoadingSpinner.js (loading state)
- EmptyState.js (no data state)

---

## 📁 context/ - Global State Management

```
📄 AuthContext.js         - 🔐 Authentication state
                           Provides:
                           - user (current user object)
                           - login() function
                           - logout() function
                           - isLoggedIn boolean
                           - loading state

📄 ThemeContext.js        - 🎨 Theme management
                           Provides:
                           - isDark boolean
                           - toggleTheme() function
                           - mounted boolean
```

**Future contexts you might add:**
- NotificationContext.js (notifications)
- ChatContext.js (real-time chat)
- DataContext.js (API data)

---

## 📁 styles/ - All Styling Files

### Global Styles
```
📄 globals.css            - 🌍 Global styles
                           - Tailwind directives
                           - Base resets
                           - Global animations
                           - Scrollbar styling

📄 theme.css              - 🎨 CSS variables
                           - Light mode colors
                           - Dark mode colors
                           - Theme system
```

### CSS Modules (Component-Scoped)
```
📄 Landing.module.css     - Landing page styles
📄 Login.module.css       - Login page styles
📄 Signup.module.css      - Signup page styles
📄 Dashboard.module.css   - Dashboard styles (all 3 dashboards)
📄 Sidebar.module.css     - Sidebar component styles
```

**Naming Convention:**
- `ComponentName.module.css` for components
- `PageName.module.css` for pages
- `.module.css` extension for CSS Modules

---

## 📁 lib/ - Database & Utilities

```
📄 db.js                  - 💾 MySQL connection
                           - Connection pooling
                           - Error handling
                           - Auto-reconnect

📄 dbInit.js              - 🏗️ Database schema setup
                           - Creates all 10 tables
                           - Run once: `node lib/dbInit.js`

📄 seed.js                - 🌱 Sample data generator
                           - 11 users
                           - 10 jobs
                           - 14 proposals
                           - 4 projects
                           - Run: `npm run seed`
```

**Future utilities you might add:**
- api.js (API client)
- validation.js (form validation)
- helpers.js (utility functions)
- constants.js (app constants)
- formatters.js (data formatting)

---

## 📁 .github/ - GitHub Configuration

```
📄 copilot-instructions.md - GitHub Copilot setup guide
```

---

## 📁 node_modules/ - Dependencies

```
Contains all installed npm packages
(Auto-generated, don't modify)
```

---

## 📁 .next/ - Build Output

```
Next.js build artifacts
(Auto-generated, don't commit)
```

---

## 🗺️ Navigation Paths

### URL Routes
```
/                          → pages/index.js (Landing)
/login                     → pages/login.js
/signup                    → pages/signup.js
/client/dashboard          → pages/client/dashboard.js
/freelancer/dashboard      → pages/freelancer/dashboard.js
/admin/dashboard           → pages/admin/dashboard.js
```

### Import Paths
```javascript
// Components
import Sidebar from '../../components/Sidebar'

// Context
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

// Styles
import styles from '../../styles/Dashboard.module.css'

// Database
import db from '../../lib/db'
```

---

## 🎯 Quick File Finder

### Need to change...

**Landing page content?**
→ `pages/index.js` + `styles/Landing.module.css`

**Login form?**
→ `pages/login.js` + `styles/Login.module.css`

**Client dashboard?**
→ `pages/client/dashboard.js` + `styles/Dashboard.module.css`

**Sidebar navigation?**
→ `components/Sidebar.js` + `styles/Sidebar.module.css`

**Colors/theme?**
→ `styles/theme.css` + `tailwind.config.js`

**Database schema?**
→ `lib/dbInit.js`

**Sample data?**
→ `lib/seed.js`

**Authentication logic?**
→ `context/AuthContext.js`

**Environment variables?**
→ `.env.local`

---

## 📊 File Statistics

```
Total Files:        35+
Pages:              8
Components:         1
Context Providers:  2
CSS Files:          7
Database Scripts:   3
Documentation:      8
Config Files:       7
```

---

## 🔍 Search Tips

### Find by Feature

**Authentication:**
- `context/AuthContext.js` (logic)
- `pages/login.js` (UI)
- `pages/signup.js` (UI)

**Theme System:**
- `context/ThemeContext.js` (logic)
- `styles/theme.css` (variables)
- `styles/globals.css` (global styles)

**Navigation:**
- `components/Sidebar.js` (component)
- `styles/Sidebar.module.css` (styles)

**Database:**
- `lib/db.js` (connection)
- `lib/dbInit.js` (schema)
- `lib/seed.js` (data)

**Dashboards:**
- `pages/client/dashboard.js`
- `pages/freelancer/dashboard.js`
- `pages/admin/dashboard.js`
- `styles/Dashboard.module.css` (shared styles)

---

## 🎨 Style System Map

```
Global Level:
└─ styles/globals.css           (Tailwind + Base styles)
   └─ styles/theme.css          (CSS variables)
      └─ tailwind.config.js     (Tailwind customization)

Component Level:
└─ styles/*.module.css          (Scoped styles)
```

---

## 📦 Package Dependencies Map

```
Production:
├─ next              (Framework)
├─ react             (UI Library)
├─ react-dom         (React renderer)
└─ mysql             (Database driver)

Development:
├─ tailwindcss       (CSS framework)
├─ autoprefixer      (CSS post-processor)
└─ postcss           (CSS processor)
```

---

## 🚀 Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build            # Build for production
npm start                # Start production server

# Database
node lib/dbInit.js       # Initialize tables
npm run seed             # Add sample data

# Package Management
npm install              # Install dependencies
npm install <package>    # Add new package
```

---

## 📝 File Modification Guide

### Frequently Modified Files

**Daily Development:**
- Pages in `pages/` folder
- Styles in `styles/` folder
- Components in `components/` folder

**Occasionally Modified:**
- Context providers in `context/`
- Database scripts in `lib/`
- Tailwind config

**Rarely Modified:**
- `_app.js` and `_document.js`
- `.env.local` (only when settings change)
- Configuration files

**Never Modify:**
- `node_modules/`
- `.next/`
- `package-lock.json` (auto-generated)

---

## 🎯 File Creation Patterns

### Adding a New Page

1. **Create page file:**
   ```
   pages/client/new-feature.js
   ```

2. **Create CSS module:**
   ```
   styles/NewFeature.module.css
   ```

3. **Add to sidebar navigation:**
   ```
   components/Sidebar.js
   ```

### Adding a New Component

1. **Create component file:**
   ```
   components/NewComponent.js
   ```

2. **Create CSS module:**
   ```
   styles/NewComponent.module.css
   ```

3. **Import and use:**
   ```javascript
   import NewComponent from '../components/NewComponent'
   ```

---

## 🎓 Learning Path by Files

### Beginner (Start here)
1. `pages/index.js` - Simple page structure
2. `styles/Landing.module.css` - CSS modules basics
3. `components/Sidebar.js` - Component basics
4. `context/AuthContext.js` - Context API

### Intermediate
1. `pages/client/dashboard.js` - Complex page
2. `lib/db.js` - Database connection
3. `tailwind.config.js` - Configuration
4. `_app.js` - App structure

### Advanced
1. `lib/dbInit.js` - Database schema
2. `lib/seed.js` - Data seeding
3. `context/ThemeContext.js` - Advanced context
4. Custom animations in CSS files

---

## 📋 File Priority Checklist

### Must Understand
- [x] `pages/index.js` - Landing page
- [x] `pages/login.js` - Authentication
- [x] `pages/client/dashboard.js` - Dashboard structure
- [x] `components/Sidebar.js` - Navigation
- [x] `context/AuthContext.js` - Auth state
- [x] `styles/globals.css` - Global styles

### Should Understand
- [ ] `lib/db.js` - Database connection
- [ ] `lib/dbInit.js` - Database schema
- [ ] `context/ThemeContext.js` - Theme system
- [ ] `tailwind.config.js` - Tailwind config
- [ ] `_app.js` - App wrapper

### Nice to Understand
- [ ] `lib/seed.js` - Seed script
- [ ] `next.config.js` - Next.js config
- [ ] `postcss.config.js` - PostCSS config
- [ ] `_document.js` - HTML document

---

**This file map helps you:**
- ✅ Find files quickly
- ✅ Understand file relationships
- ✅ Know where to add new features
- ✅ Navigate the project confidently
- ✅ Learn the architecture

**Pro Tip:** Bookmark this file for quick reference!

---

*Last Updated: January 30, 2026*
*Project: ProLance Lite v0.1.0*
