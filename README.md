# Aves Foundation - Aviation Learning Platform

A modern web application for aviation education built with Next.js. Users can explore aviation courses, earn certifications, and connect with a community of learners.

---

## Quick Start Guide

### 1. Prerequisites

Before you begin, make sure you have:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

### 2. Clone the Repository

```bash
git clone <your-repository-url>
cd Aves-Foundation
```

### 3. Install Dependencies

```bash
npm install
```

This will download all required packages (React, Next.js, Tailwind CSS, etc.).

### 4. Set Up Environment Variables (Optional - for Google Sign-In)

To enable Google Sign-In, you need to create a `.env.local` file:

**Step 1: Create OAuth credentials in Google Cloud Console**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth client ID**
5. Choose **Web application**
6. Add this URL to "Authorized redirect URIs":
   ```
   http://localhost:3000/api/auth/google/callback
   ```
7. Copy the **Client ID** and **Client Secret**

**Step 2: Create `.env.local` file**

In the project root, create a file named `.env.local` and add:

```
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id_here
NEXT_PUBLIC_GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
JWT_SECRET=your_secret_key_here
```

Replace `your_client_id_here`, `your_client_secret_here`, and `your_secret_key_here` with your actual values.

### 5. Run the Development Server

```bash
npm run dev
```

Open your browser and go to:
```
http://localhost:3000
```

### 6. Test the Application

- **View Courses**: Click on "Courses" to see available aviation courses
- **Sign Up**: Click "Register" to create an account
- **Sign In**: Click "Login" to access your dashboard
- **Google Sign-In** (if configured): Click "Continue with Google" on login/register pages

### 7. Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
app/
├── api/                 # API routes (authentication, courses, etc.)
├── courses/             # Course pages
├── dashboard/           # User dashboard
├── login/               # Login page
├── register/            # Registration page
└── page.tsx             # Home page

components/
├── Navbar.tsx           # Navigation bar

data/
├── courses.json         # Course data
├── certifications.json  # Certification data
├── users.json           # User accounts
└── forum.json           # Community forum posts

lib/
├── auth.ts              # Authentication utilities
├── mongodb.ts           # Database helpers
└── middleware.ts        # Middleware functions

public/
├── images/              # Images and logos
├── google-logo.svg      # Google OAuth logo
└── hero-aviation.svg    # Hero image fallback

types/
└── index.ts             # TypeScript type definitions
```

---

## Features

✅ **User Authentication**
- Local email/password registration and login
- Google OAuth 2.0 sign-in
- Secure JWT-based sessions

✅ **Course Management**
- Browse aviation courses by category
- View course details and enroll
- Track learning progress

✅ **Certifications**
- View available certifications
- Track certification progress

✅ **Community**
- Join community discussions
- Share knowledge with other learners

✅ **Responsive Design**
- Mobile-friendly interface
- Works on desktop, tablet, and phone

---

## Important Notes

1. **Development Data**: This project uses JSON files in the `data/` folder for storage. For production, connect to a real database like MongoDB or PostgreSQL.

2. **Environment Variables**: Never commit `.env.local` to Git. Add it to `.gitignore` (already done).

3. **Google OAuth Secret**: Keep `GOOGLE_CLIENT_SECRET` private. Never share it or commit it to version control.

4. **Removed Files**: Legacy Python files and old HTML templates have been removed as this is now a full Next.js application.

---

## Troubleshooting

### Issue: "npm install" fails
**Solution**: 
- Delete `node_modules` folder: `rm -rf node_modules`
- Delete `package-lock.json`
- Run `npm install` again

### Issue: Google Sign-In shows an error
**Solution**:
- Check that `.env.local` has the correct Client ID and Client Secret
- Verify the redirect URI in Google Cloud Console matches exactly
- Restart the dev server after changing `.env.local`

### Issue: Build fails with TypeScript errors
**Solution**:
- Run `npm run build` to see detailed errors
- Check that all required types are imported in files

---

## Deployment

To deploy this app to production:

1. **Vercel** (Recommended - easiest)
   - Connect your GitHub repo to [Vercel](https://vercel.com/)
   - Add environment variables in Vercel dashboard
   - Deploy with one click

2. **Other Platforms** (Docker, AWS, etc.)
   - Build: `npm run build`
   - Start: `npm run start`
   - Set environment variables before running

---

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the error message in the browser console (F12)
3. Check the terminal output for detailed logs
4. Contact the development team with the error details

---

## License

This project is part of the Aves Foundation initiative for aviation education.
