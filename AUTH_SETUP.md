Google OAuth Setup

This project includes a basic Google OAuth 2.0 flow:
- Frontend redirects users to Google consent using `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
- Google redirects back to `/api/auth/google/callback` with a `code` parameter.
- The server route at `app/api/auth/google/callback/route.ts` exchanges the code for tokens using `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

To enable full Google Sign-In locally:

1. Create OAuth 2.0 credentials in Google Cloud Console
   - Application type: Web application
   - Authorized redirect URI: `http://localhost:3000/api/auth/google/callback` (adjust for your dev host)
   - Note the `Client ID` and `Client Secret`.

2. Add these to your local environment (create a `.env.local` file at the project root):

```
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_frontend_client_id
NEXT_PUBLIC_GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback

# Server-side secrets (used by the callback route to exchange code for tokens)
GOOGLE_CLIENT_ID=your_server_client_id
GOOGLE_CLIENT_SECRET=your_server_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
```

3. Restart the Next.js dev server (`npm run dev`).

Notes:
- For development you can set both NEXT_PUBLIC_* and non-public vars to the same client id, but in production the server-side `GOOGLE_CLIENT_SECRET` must remain private.
- If you do not set server-side `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, the frontend will still redirect users to Google, but the callback route will return an explanatory message and won't complete the token exchange.
- After a successful exchange the current callback returns the `tokenData` and `userInfo` JSON. In production you should create/find a user and establish a session or JWT.
