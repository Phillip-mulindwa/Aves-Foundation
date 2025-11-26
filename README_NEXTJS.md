# Aves Foundation - Next.js 14 Application

A complete aviation learning and certification platform built with Next.js 14, TypeScript, TailwindCSS, Framer Motion, and MongoDB.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14, TypeScript, TailwindCSS, Framer Motion
- **Authentication**: JWT-based authentication with secure password hashing
- **Role-Based Access**: Admin, Learner, and Trainer roles
- **MongoDB Database**: All data stored in MongoDB
- **Aviation-Themed UI**: Orange, black, and white color scheme with animations
- **Responsive Design**: Mobile-first, fully responsive layouts
- **Course Management**: Full CRUD operations for courses and lessons
- **Progress Tracking**: Track learning progress and completion
- **Certifications**: Certification matching and tracking
- **Job Board**: Aviation job listings
- **Community Forum**: Discussion boards and interactions
- **Analytics Dashboard**: Platform statistics and insights

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- MongoDB (local or MongoDB Atlas)
- Git

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   cd Aves-Foundation-1
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/aves-foundation
   # Or use MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aves-foundation
   
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Start MongoDB** (if using local MongoDB):
   ```bash
   # On macOS with Homebrew:
   brew services start mongodb-community
   
   # On Linux:
   sudo systemctl start mongod
   
   # On Windows:
   # Start MongoDB service from Services panel
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
aves-foundation/
├── app/                    # Next.js 14 app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── courses/      # Course endpoints
│   │   └── ...
│   ├── courses/          # Course pages
│   ├── dashboard/        # Dashboard page
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/           # Reusable React components
│   ├── Navbar.tsx       # Navigation component
│   └── ...
├── context/             # React Context providers
│   └── AuthContext.tsx  # Authentication context
├── lib/                 # Utility libraries
│   ├── mongodb.ts       # MongoDB connection
│   ├── auth.ts          # Authentication utilities
│   ├── middleware.ts    # API middleware
│   └── db/             # Database models
├── types/              # TypeScript type definitions
│   └── index.ts
├── hooks/              # Custom React hooks
├── services/           # API service functions
└── public/            # Static assets
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

- **Registration**: `/api/auth/register` - Creates new user account
- **Login**: `/api/auth/login` - Authenticates user and returns JWT
- **Logout**: `/api/auth/logout` - Clears authentication token
- **Protected Routes**: Use `withAuth` middleware for protected API routes

## 🎨 Styling

The application uses:
- **TailwindCSS** for utility-first styling
- **Custom color scheme**: Aviation orange (#FF6B35), black (#0A0A0A), white (#FFFFFF)
- **Framer Motion** for animations
- **Glass morphism effects** for modern UI elements

## 📊 Database Models

- **Users**: User accounts with roles (admin, learner, trainer)
- **Courses**: Course catalog with lessons
- **Lessons**: Individual course lessons
- **Progress**: User learning progress tracking
- **Certifications**: Certification programs
- **Partners**: Certification partner organizations
- **Jobs**: Job listings
- **Discussions**: Community forum posts
- **Notifications**: User notifications

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway
- Render

## 🔧 Environment Variables

Required environment variables:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `NEXT_PUBLIC_APP_URL`: Application URL (for production)

## 📝 API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/[id]` - Get course by ID
- `POST /api/courses` - Create course (admin/trainer only)
- `POST /api/courses/enroll` - Enroll in course

## 🎯 Future Enhancements

- [ ] AI Aviation Tutor integration
- [ ] Video streaming for lessons
- [ ] Real-time notifications
- [ ] Payment integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Email notifications
- [ ] Certificate generation
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is designed for educational and development purposes.

## 🆘 Support

For issues and questions, please refer to the project repository.

---

**Aves Foundation** - Empowering Aviation Talent in Africa ✈️


