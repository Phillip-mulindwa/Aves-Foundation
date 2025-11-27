import { NextRequest, NextResponse } from 'next/server';
import { hashPassword, generateToken } from '@/lib/auth';
import { readFileSync, writeFileSync } from 'fs';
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

// Save users data to JSON file
function saveUsersData(users: any[]) {
  try {
    const filePath = path.join(process.cwd(), 'data', 'users.json');
    writeFileSync(filePath, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error saving users data:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password, full_name, role = 'learner', phone, country } = body;

    if (!username || !email || !password || !full_name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const users = loadUsersData();
    const existingUser = users.find((u: any) => u.email === email || u.username === username);
    
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);
    const newUser = {
      id: Math.max(...users.map((u: any) => u.id || 0), 0) + 1,
      username,
      email,
      password: hashedPassword,
      full_name,
      role,
      phone: phone || '',
      country: country || '',
      enrolled_courses: [],
      certification_attempts: [],
      created_at: new Date().toISOString(),
      last_login: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsersData(users);

    const token = generateToken(String(newUser.id), newUser.role);
    const safeUser = {
      _id: String(newUser.id),
      username: newUser.username,
      email: newUser.email,
      fullName: newUser.full_name,
      role: newUser.role,
      phone: newUser.phone,
      country: newUser.country,
      enrolledCourses: (newUser.enrolled_courses || []).map((x: any) => String(x)),
      completedCourses: [],
      certifications: [],
      bookmarks: [],
      createdAt: newUser.created_at,
      updatedAt: newUser.last_login,
    };

    const response = NextResponse.json({ user: safeUser, token });
    response.cookies.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' });
    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


