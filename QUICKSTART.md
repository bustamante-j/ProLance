# ProLance Lite - Quick Reference Guide

## 🚀 Getting Started in 3 Steps

1. **Install Dependencies** (Already done!)
   ```bash
   npm install
   ```

2. **Setup MySQL Database**
   ```bash
   # Create database in MySQL
   mysql -u root -p
   CREATE DATABASE prolance_lite;
   EXIT;
   
   # Initialize tables
   node lib/dbInit.js
   
   # Add sample data
   npm run seed
   ```

3. **Start the Server**
   ```bash
   npm run dev
   ```
   Visit: http://localhost:3000

## 🎨 Design Features

### Color Palette
Used throughout the design:
- Primary: `#bb92d5` → `#b0cd9c` (Purple to Green gradient)
- CSS Variables: `--color-primary-400`, `--color-accent-100`
- Theme colors auto-adjust for dark/light mode

### Animations
All elements have smooth entrance animations:
- `slideInLeft` - Sidebar, headers
- `slideInRight` - Hero images
- `slideUp` - Cards, sections
- `fadeIn` - Page transitions
- `pulseGlow` - Interactive elements

### Responsive Breakpoints
- **Desktop**: > 768px (Full sidebar)
- **Tablet**: 768px (Collapsed sidebar option)
- **Mobile**: < 480px (Hamburger menu)

## 📁 File Structure

### Where to Add New Features

#### New Component
```
components/
  └── YourComponent.js

styles/
  └── YourComponent.module.css
```

#### New Page (Client)
```
pages/
  └── client/
      └── new-page.js

styles/
  └── NewPage.module.css
```

#### New Context
```
context/
  └── YourContext.js
```

## 🔐 Demo Credentials

| Role       | Email                    | Password   | Access        |
|------------|--------------------------|------------|---------------|
| Client     | sarah@client.com         | hashed123  | Post jobs     |
| Freelancer | james@freelancer.com     | hashed123  | Find work     |
| Admin      | admin@prolance.com       | hashed123  | Manage all    |

## 🎯 Key Components

### Sidebar Component
```javascript
import Sidebar from '../../components/Sidebar';

// Usage in dashboard pages
<Sidebar role="client" />  // or "freelancer" or "admin"
```

### Auth Context
```javascript
import { useAuth } from '../context/AuthContext';

const { user, login, logout, isLoggedIn } = useAuth();
```

### Theme Context
```javascript
import { useTheme } from '../context/ThemeContext';

const { isDark, toggleTheme } = useTheme();
```

## 🎨 CSS Module Pattern

```javascript
// Import styles
import styles from '../styles/ComponentName.module.css';

// Use in JSX
<div className={styles.container}>
  <button className={styles.primaryButton}>
    Click Me
  </button>
</div>
```

## 📊 Database Tables

| Table               | Purpose                        |
|---------------------|--------------------------------|
| users               | All users (client/freelancer/admin) |
| freelancer_profiles | Freelancer skills, rates       |
| client_profiles     | Client company info            |
| jobs                | Posted jobs                    |
| proposals           | Freelancer bids on jobs        |
| projects            | Active/completed work          |
| submissions         | Work deliverables              |
| payments            | Payment tracking               |
| reviews             | Ratings and feedback           |
| messages            | Chat messages                  |

## 🛠️ Common Tasks

### Add a New Dashboard Page

1. Create file: `pages/client/new-feature.js`
2. Copy structure from existing dashboard
3. Create CSS: `styles/NewFeature.module.css`
4. Add navigation in `Sidebar.js`

### Customize Colors

Edit `styles/theme.css`:
```css
:root {
  --color-primary-400: #your-color;
  --color-accent-100: #your-color;
}
```

### Add Animation to Element

```css
.yourElement {
  animation: slideUp 0.6s ease-out;
}
```

### Create New Context

```javascript
// context/YourContext.js
import { createContext, useState, useContext } from 'react';

const YourContext = createContext();

export const YourProvider = ({ children }) => {
  const [state, setState] = useState(initialValue);
  
  return (
    <YourContext.Provider value={{ state, setState }}>
      {children}
    </YourContext.Provider>
  );
};

export const useYour = () => useContext(YourContext);
```

## 🐛 Common Issues

### Problem: Database won't connect
**Solution**: 
- Check MySQL is running
- Verify `.env.local` credentials
- Ensure database exists

### Problem: Styles not applying
**Solution**: 
- Restart dev server
- Clear `.next` folder: `rm -rf .next`
- Check CSS module import

### Problem: Page shows blank
**Solution**: 
- Check browser console for errors
- Verify user is logged in for protected routes
- Check if data is loading

### Problem: Theme not saving
**Solution**: 
- Clear localStorage
- Check browser localStorage permissions
- Verify ThemeContext is in `_app.js`

## 💡 Tips for Beginners

### 1. Understanding the Flow
```
User visits → Landing page (index.js)
  ↓
Clicks Login → login.js
  ↓
Enters credentials → AuthContext updates
  ↓
Redirects to dashboard → client/dashboard.js
```

### 2. CSS Modules Scoping
```javascript
// ✅ Good - Scoped to component
import styles from './Component.module.css';
<div className={styles.box}></div>

// ❌ Avoid - Global styles
<div className="box"></div>
```

### 3. Context vs Props
```javascript
// Use Context for global state (theme, auth)
const { user } = useAuth();

// Use Props for component-specific data
<Card title="Job Title" budget={5000} />
```

### 4. When to Create New Components
Create a new component when:
- Code is used in multiple places
- Component is complex (>100 lines)
- Improves readability
- Need to test separately

### 5. File Naming Conventions
- Components: `PascalCase.js` (Sidebar.js)
- Pages: `kebab-case.js` (post-job.js)
- Styles: `ComponentName.module.css`
- Context: `ContextName.js`

## 📚 Learning Resources

### Next.js
- [Next.js Docs](https://nextjs.org/docs)
- Pages Router (what we're using)
- File-based routing

### React
- [React Docs](https://react.dev)
- Hooks (useState, useEffect, useContext)
- Component patterns

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com)
- Utility classes
- Custom configuration

### MySQL
- [MySQL Docs](https://dev.mysql.com/doc/)
- Basic SQL queries
- Database design

## 🎓 Next Learning Steps

1. **Add More Pages**: Create proposal, messages, profile pages
2. **Form Handling**: Add form validation with React Hook Form
3. **API Routes**: Create Next.js API endpoints
4. **State Management**: Explore React Query or SWR
5. **Testing**: Learn Jest and React Testing Library
6. **Deployment**: Deploy to Vercel or Netlify

## 📱 Test Checklist

Before showing your project:
- [ ] Test all 3 dashboards (Client, Freelancer, Admin)
- [ ] Toggle dark/light mode
- [ ] Test mobile responsive (use DevTools)
- [ ] Try sidebar collapse
- [ ] Test authentication (login/logout)
- [ ] Verify all links work
- [ ] Check browser console for errors
- [ ] Test on different browsers

## 🎉 You're Ready!

Your ProLance Lite platform is fully set up with:
- ✅ Modern, animated UI
- ✅ Dark/Light mode
- ✅ Fully responsive design
- ✅ 3 role-based dashboards
- ✅ Modular, maintainable code
- ✅ Professional color scheme
- ✅ Sample data to explore

**Next**: Run `npm run dev` and start exploring!

---
Happy coding! 🚀
