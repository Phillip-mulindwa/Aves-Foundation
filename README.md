Aves Foundation - Next.js app

Simple step-by-step setup (for local development)

1) Prerequisites
   - Node.js (v18+ recommended) and npm installed
   - Git installed

2) Get the code
   - If you don't already have it locally, clone:
     git clone <your-repo-url>
   - Change directory:
     cd Aves-Foundation

3) Install dependencies
```bash
npm install
```

4) Google OAuth (optional, required for Google Sign-In)
   - Go to https://console.cloud.google.com/
   - Create a project or use an existing one
   - Go to APIs & Services -> Credentials -> Create Credentials -> OAuth client ID
   - Application type: Web application
   - Authorized redirect URI: http://localhost:3000/api/auth/google/callback
   - Copy the Client ID and Client Secret

   - Create a `.env.local` file in the project root with these values:
```
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id_here
NEXT_PUBLIC_GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
JWT_SECRET=change-this-secret
```

5) Run the dev server
```bash
npm run dev
```
- Open http://localhost:3000 in your browser
- Use the Login or Register page and click "Continue with Google" to test Google Sign-In

6) Build for production
```bash
npm run build
npm run start
```

7) Notes
   - I removed old Python files and legacy templates that are not part of the Next.js app.
   - The app stores data in `data/` (JSON files) for demo purposes. In production, replace with a real DB.
   - For production, keep `GOOGLE_CLIENT_SECRET` private (do not commit `.env.local`).

If anything breaks after the cleanup, tell me which page or error you see and I will fix it.
