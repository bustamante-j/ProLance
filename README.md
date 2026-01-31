# ProLance Lite

A simplified freelancing platform built with Next.js and React that connects clients with freelancers for project collaboration.

## Features

### Client Dashboard
- Post jobs with budget and requirements
- View proposals from freelancers
- Hire freelancers and track project progress
- Chat functionality
- Payment management
- Rate freelancers

### Freelancer Dashboard
- Browse available jobs
- Submit proposals
- Track active projects
- Submit deliverables
- View earnings
- Build portfolio

### Admin Dashboard
- User management
- Monitor jobs and projects
- Handle complaints
- Platform analytics

## Tech Stack

- **Frontend**: Next.js (Pages Directory), React
- **Styling**: Tailwind CSS with CSS Modules
- **State Management**: React Context API
- **Database**: MySQL (using raw SQL queries)
- **Features**: Dark/Light mode, Responsive design, Collapsible sidebar

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd prolanceNew
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your MySQL credentials:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=prolance_lite
```

4. Create the database:
```bash
# Log into MySQL
mysql -u root -p

# Create database
CREATE DATABASE prolance_lite;
EXIT;
```

5. Initialize database tables:
```bash
node lib/dbInit.js
```

6. Seed the database with sample data:
```bash
npm run seed
```

7. Run the development server:
```bash
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Accounts

After seeding the database, you can use these credentials:

- **Client**: sarah@client.com / hashed123
- **Freelancer**: james@freelancer.com / hashed123
- **Admin**: admin@prolance.com / hashed123

## Project Structure

```
prolanceNew/
├── components/          # Reusable React components
│   └── Sidebar.js       # Navigation sidebar component
├── context/             # React Context providers
│   ├── AuthContext.js   # Authentication state
│   └── ThemeContext.js  # Theme management
├── lib/                 # Utility functions
│   ├── db.js            # Database connection
│   ├── dbInit.js        # Database schema setup
│   └── seed.js          # Database seeding script
├── pages/               # Next.js pages
│   ├── _app.js          # App wrapper with providers
│   ├── _document.js     # HTML document wrapper
│   ├── index.js         # Landing page
│   ├── login.js         # Login page
│   ├── signup.js        # Signup page
│   ├── client/          # Client-specific pages
│   ├── freelancer/      # Freelancer-specific pages
│   └── admin/           # Admin-specific pages
├── styles/              # CSS modules and global styles
│   ├── globals.css      # Global styles
│   ├── theme.css        # Theme variables
│   └── *.module.css     # Component-specific styles
└── public/              # Static assets
```

## Features

### Theme System
- Light/Dark mode toggle
- Persistent theme preference
- Smooth transitions
- CSS variables for easy customization

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on mobile
- Hamburger menu
- Optimized for all screen sizes

### Animations
- Smooth page transitions
- Element entrance animations
- Interactive hover effects
- Loading states

## Color Palette

The design uses a custom gradient color palette:
- Primary: #bb92d5, #c392ce, #cc92c6, #d492bf, #dc91b8
- Secondary: #dc98b2, #d3a6ad, #c9b4a8
- Accent: #bec0a2, #b0cd9c

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

### Adding New Features

1. Create new components in `/components`
2. Add pages in the appropriate directory under `/pages`
3. Create corresponding CSS modules in `/styles`
4. Update context providers if needed

## Database Schema

### Users
- id, name, email, password, role (client/freelancer/admin)

### Freelancer Profiles
- user_id, skills, hourly_rate, bio, portfolio_url, rating

### Client Profiles
- user_id, company_name, payment_method

### Jobs
- client_id, title, description, budget, deadline, skills, status

### Proposals
- job_id, freelancer_id, bid_amount, cover_letter, status

### Projects
- job_id, freelancer_id, client_id, status (pending/in_progress/review/completed)

### Submissions
- project_id, submission_message, file_path, status

### Payments
- project_id, amount, status (pending/held/released)

### Reviews
- project_id, reviewer_id, reviewed_user_id, rating, comment

## Notes

- This is a **test/demo project** - authentication is simulated
- File uploads are mocked in the UI
- Payment processing is simulated (status tracking only)
- No real money transactions

## Future Enhancements

- Real authentication with JWT
- File upload functionality
- Payment gateway integration
- Real-time chat with WebSockets
- Email notifications
- Advanced search and filtering
- Two-factor authentication

## License

This project is for educational/demonstration purposes.
