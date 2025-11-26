# Aves Foundation - Complete Setup Guide

## 🎯 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/aves-foundation`

#### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string from Atlas dashboard
4. Use format: `mongodb+srv://username:password@cluster.mongodb.net/aves-foundation`

### 3. Configure Environment Variables

Create `.env.local` file:
```env
MONGODB_URI=mongodb://localhost:27017/aves-foundation
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Important**: Generate a strong JWT_SECRET:
```bash
# On Linux/Mac:
openssl rand -base64 32

# Or use any random string generator
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Open Browser
Navigate to: http://localhost:3000

## 📁 Project Structure

```
aves-foundation/
├── app/                      # Next.js 14 App Router
│   ├── api/                 # API Routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── courses/        # Course endpoints
│   │   └── certifications/ # Certification endpoints
│   ├── courses/            # Course pages
│   ├── dashboard/          # Dashboard page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── certifications/     # Certification pages
│   ├── jobs/               # Job board
│   ├── community/          # Community forum
│   ├── profile/            # User profile
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/             # React components
│   └── Navbar.tsx         # Navigation component
├── context/               # React Context
│   └── AuthContext.tsx    # Auth context provider
├── lib/                   # Utilities
│   ├── mongodb.ts         # MongoDB connection
│   ├── auth.ts            # Auth utilities
│   ├── middleware.ts      # API middleware
│   └── db/               # Database models
│       └── models.ts     # MongoDB models
├── types/                # TypeScript types
│   └── index.ts
└── public/              # Static assets
```

## 🎨 Design System

### Colors
- **Primary Orange**: `#FF6B35` - Main brand color
- **Dark Orange**: `#E55A2B` - Hover states
- **Black**: `#0A0A0A` - Background
- **White**: `#FFFFFF` - Text and accents

### Typography
- **Display Font**: Poppins (headings)
- **Body Font**: Inter (body text)

### Animations
- Framer Motion for page transitions
- Smooth hover effects
- Floating animations
- Radar-style animations

## 🔐 Authentication Flow

1. User registers → JWT token created
2. Token stored in HTTP-only cookie
3. Protected routes check token via middleware
4. User data stored in React Context

## 📊 Database Collections

The application uses these MongoDB collections:
- `users` - User accounts
- `courses` - Course catalog
- `lessons` - Course lessons
- `progress` - Learning progress
- `certifications` - Certification programs
- `partners` - Partner organizations
- `jobs` - Job listings
- `discussions` - Forum posts
- `notifications` - User notifications

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL`
4. Deploy!

### Other Platforms

The app can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Render
- DigitalOcean

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Check MongoDB is running (local)
- Verify connection string format
- Check network/firewall settings (Atlas)
- Ensure IP is whitelisted (Atlas)

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version (18+ required)

### Authentication Issues
- Verify JWT_SECRET is set
- Check cookie settings
- Clear browser cookies
- Check API route responses

## 📝 Next Steps

1. **Add Seed Data**: Create scripts to populate initial courses/certifications
2. **Add Images**: Upload course images to `/public/images`
3. **Configure Email**: Set up email service for notifications
4. **Add Payments**: Integrate payment gateway for paid courses
5. **Deploy**: Deploy to production platform

## 🎓 Features to Implement

- [ ] Course video player
- [ ] Progress tracking UI
- [ ] Quiz system
- [ ] Certificate generation
- [ ] Email notifications
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Search functionality
- [ ] Filtering and sorting

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion)

---

**Need Help?** Check the main README or open an issue in the repository.


