import { NextRequest, NextResponse } from 'next/server';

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

    // For now return user info; in production you would create/find user and create a session
    return NextResponse.json({ tokenData, userInfo });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
