# ProLance Lite - Setup Instructions

## Quick Start Guide

### 1. Prerequisites Check
Before starting, ensure you have:
- ✅ Node.js installed (v16+)
- ✅ MySQL Server installed and running
- ✅ A code editor (VS Code recommended)

### 2. Database Setup

#### Option A: Using MySQL Command Line
```bash
# Open MySQL
mysql -u root -p

# Create the database
CREATE DATABASE prolance_lite;

# Exit MySQL
EXIT;
```

#### Option B: Using phpMyAdmin or MySQL Workbench
- Create a new database named `prolance_lite`
- Ensure your MySQL server is running on localhost:3306

### 3. Configure Environment

The `.env.local` file has been created with default settings:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=prolance_lite
```

**Important**: Update the `DB_PASSWORD` field if your MySQL root user has a password.

### 4. Initialize Database Tables

Run this command to create all necessary tables:
```bash
node lib/dbInit.js
```

### 5. Seed Sample Data

Populate the database with test data (10 sample jobs, freelancers, etc.):
```bash
npm run seed
```

### 6. Start Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Demo Accounts

Use these credentials to test different user roles:

### Client Account
- Email: `sarah@client.com`
- Password: `hashed123`
- Access: Client Dashboard

### Freelancer Account
- Email: `james@freelancer.com`
- Password: `hashed123`
- Access: Freelancer Dashboard

### Admin Account
- Email: `admin@prolance.com`
- Password: `hashed123`
- Access: Admin Dashboard

## Testing the Application

### 1. Landing Page
- Visit http://localhost:3000
- Toggle dark/light mode
- Navigate through sections
- Click "Get Started" or "Login"

### 2. Authentication Flow
- Sign up with a new account
- Or login with demo credentials
- Test role-based routing

### 3. Dashboard Features
- **Client**: Post jobs, view proposals, track projects
- **Freelancer**: Browse jobs, send proposals, track earnings
- **Admin**: Manage users, monitor platform activity

### 4. Responsive Design
- Test on mobile (use browser DevTools)
- Toggle sidebar collapse
- Try the hamburger menu on mobile

### 5. Theme Toggle
- Switch between light and dark modes
- Verify persistence (refresh page)
- Check color transitions

## Project Structure Overview

```
prolanceNew/
├── components/
│   └── Sidebar.js              # Navigation component
├── context/
│   ├── AuthContext.js          # User authentication state
│   └── ThemeContext.js         # Dark/light theme management
├── lib/
│   ├── db.js                   # MySQL connection
│   ├── dbInit.js               # Database schema setup
│   └── seed.js                 # Sample data generator
├── pages/
│   ├── index.js                # Landing page
│   ├── login.js                # Login page
│   ├── signup.js               # Signup page
│   ├── client/dashboard.js     # Client dashboard
│   ├── freelancer/dashboard.js # Freelancer dashboard
│   └── admin/dashboard.js      # Admin dashboard
├── styles/
│   ├── globals.css             # Global styles
│   ├── theme.css               # CSS variables
│   ├── Landing.module.css      # Landing page styles
│   ├── Login.module.css        # Login page styles
│   ├── Signup.module.css       # Signup page styles
│   ├── Dashboard.module.css    # Dashboard styles
│   └── Sidebar.module.css      # Sidebar styles
└── public/                     # Static assets
```

## Color Palette

The design uses a beautiful gradient palette:

**Primary Colors:**
- #bb92d5 (Purple)
- #c392ce (Lavender)
- #cc92c6 (Mauve)
- #d492bf (Pink)
- #dc91b8 (Rose)

**Secondary Colors:**
- #dc98b2 (Salmon)
- #d3a6ad (Dusty Rose)
- #c9b4a8 (Beige)

**Accent Colors:**
- #bec0a2 (Sage)
- #b0cd9c (Green)

## Key Features Implemented

### ✅ Authentication System
- Login/Signup flow
- Role-based routing (Client, Freelancer, Admin)
- Session persistence with localStorage
- Protected routes

### ✅ Theme System
- Dark/Light mode toggle
- CSS variable-based theming
- Persistent theme preference
- Smooth transitions

### ✅ Responsive Design
- Mobile-first approach
- Collapsible sidebar
- Hamburger menu for mobile
- Breakpoints: 768px, 480px

### ✅ Animations
- Page entrance animations (slideUp, slideInLeft, slideInRight)
- Hover effects on cards and buttons
- Smooth transitions on theme change
- Progress bar animations

### ✅ Dashboard Features
- **Stats cards** with real-time data
- **Project tracking** with progress bars
- **Quick actions** grid
- **Recent activity** feed
- **Data tables** for admin

### ✅ Modular Architecture
- Reusable components
- Separated concerns (components, pages, styles)
- Context-based state management
- CSS Modules for scoped styling

## Troubleshooting

### Database Connection Issues
If you get database connection errors:
1. Verify MySQL is running: `mysql --version`
2. Check credentials in `.env.local`
3. Ensure database exists: `SHOW DATABASES;` in MySQL
4. Check firewall settings

### Port Already in Use
If port 3000 is occupied:
```bash
# Kill the process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### CSS Not Loading
```bash
# Rebuild Tailwind
npm run build
npm run dev
```

## Next Steps

### Extend Functionality
1. Add more pages (My Jobs, Proposals, Messages, etc.)
2. Implement real authentication with JWT
3. Add file upload for portfolios/deliverables
4. Create chat functionality
5. Add payment integration
6. Implement search and filters

### Database Enhancements
1. Add indexes for better performance
2. Implement proper foreign key constraints
3. Add data validation
4. Create stored procedures for complex queries

### UI/UX Improvements
1. Add loading skeletons
2. Implement toast notifications
3. Create modal dialogs
4. Add form validation feedback
5. Implement infinite scroll

## Support

For issues or questions:
- Check the README.md
- Review the code comments
- Test with demo accounts
- Verify database setup

## Development Tips

### Hot Reload
Next.js supports hot module replacement - changes to files will automatically update in the browser.

### CSS Modules
All component styles use CSS Modules (`.module.css`) for scoped styling. Import them like:
```javascript
import styles from '../styles/ComponentName.module.css';
```

### Context Usage
Access auth and theme context in any component:
```javascript
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const { user, login, logout } = useAuth();
const { isDark, toggleTheme } = useTheme();
```

### Database Queries
Current implementation uses raw MySQL queries. In production, consider:
- Prisma ORM for type safety
- Query builders like Knex.js
- ORMs like Sequelize

---

**ProLance Lite** - Built with Next.js, React, and Tailwind CSS
Version 0.1.0 - January 2026
