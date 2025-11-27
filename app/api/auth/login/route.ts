import { NextRequest, NextResponse } from 'next/server';
import { verifyPassword, generateToken } from '@/lib/auth';
import { readFileSync } from 'fs';
import path from 'path';

// Load users from JSON file
function loadUsersData() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'users.json');
    const data = readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading users data:', error);
    return [];
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    const users = loadUsersData();
    const user = users.find((u: any) => u.email === email);
    
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = generateToken(String(user.id), user.role);
    const safeUser = {
      _id: String(user.id),
      username: user.username,
      email: user.email,
      fullName: user.full_name || user.fullName || '',
      role: user.role || 'learner',
      phone: user.phone || '',
      country: user.country || '',
      enrolledCourses: (user.enrolled_courses || []).map((x: any) => String(x)),
      completedCourses: (user.completed_courses || []).map((x: any) => String(x)) || [],
      certifications: (user.certification_attempts || []).map((x: any) => String(x)) || [],
      bookmarks: (user.bookmarks || []),
      createdAt: user.created_at || user.createdAt,
      updatedAt: user.updated_at || user.updatedAt,
    };

    const response = NextResponse.json({ user: safeUser, token });
    response.cookies.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' });
    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


