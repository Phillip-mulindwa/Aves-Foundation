import { NextRequest, NextResponse } from 'next/server';
import { generateToken } from '@/lib/auth';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';

// This route attempts to exchange the authorization code for tokens if server env vars are configured.
// Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and GOOGLE_REDIRECT_URI in your environment for full flow.

export async function GET(request: NextRequest) {
  try {
    const url = request.nextUrl;
    const code = url.searchParams.get('code');
    if (!code) {
      return NextResponse.json({ error: 'Missing code parameter from Google OAuth callback' }, { status: 400 });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${request.nextUrl.origin}/api/auth/google/callback`;

    if (!clientId || !clientSecret) {
      return NextResponse.json({
        message:
          'Google client credentials not configured on server. To enable full Google OAuth: set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET on the server and restart. The frontend will still redirect users to Google consent, but the server cannot exchange the code until these are set.',
        codeReceived: !!code,
      });
    }

    // Exchange code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      const text = await tokenRes.text();
      return NextResponse.json({ error: 'Failed to exchange code', details: text }, { status: 500 });
    }

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // Fetch user info
    const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!userRes.ok) {
      const text = await userRes.text();
      return NextResponse.json({ error: 'Failed to fetch userinfo', details: text }, { status: 500 });
    }

    const userInfo = await userRes.json();

    // Create or find a local user record in data/users.json, then mint our own JWT 'token'
    try {
      const usersPath = path.join(process.cwd(), 'data', 'users.json');
      let users: any[] = [];
      try {
        const raw = readFileSync(usersPath, 'utf-8');
        users = JSON.parse(raw);
      } catch (e) {
        users = [];
      }

      // Try to find existing user by email
      let user = users.find(u => String(u.email).toLowerCase() === String(userInfo.email).toLowerCase());
      if (!user) {
        const nextId = users.reduce((max, u) => Math.max(max, Number(u.id || 0)), 0) + 1;
        const newUser = {
          id: nextId,
          username: (userInfo.email || '').split('@')[0],
          email: userInfo.email || '',
          password: '',
          full_name: userInfo.name || userInfo.email || '',
          role: 'learner',
          phone: '',
          country: '',
          created_at: new Date().toISOString(),
          last_login: new Date().toISOString(),
          enrolled_courses: [],
          certification_attempts: []
        };
        users.push(newUser);
        user = newUser;
        // Persist users file (dev only)
        try {
          writeFileSync(usersPath, JSON.stringify(users, null, 2), 'utf-8');
        } catch (writeErr) {
          console.error('Failed to persist new user:', writeErr);
        }
      }

      // Mint our JWT token used by the app auth flow
      const appToken = generateToken(String(user.id), (user.role || 'learner'));

      const redirectTo = process.env.GOOGLE_POST_AUTH_REDIRECT || `${request.nextUrl.origin}/dashboard`;
      const res = NextResponse.redirect(redirectTo);

      // Set our application token as the session cookie 'token' so /api/auth/me recognizes the user
      res.cookies.set('token', appToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days
      });

      // Also set a short-lived google_access_token for any server-side needs (optional)
      if (accessToken) {
        const maxAge = tokenData.expires_in ? Number(tokenData.expires_in) : 3600;
        res.cookies.set('google_access_token', accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          sameSite: 'lax',
          maxAge,
        });
      }

      return res;
    } catch (err: any) {
      console.error('Error handling google callback user creation:', err);
      return NextResponse.json({ tokenData, userInfo });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
