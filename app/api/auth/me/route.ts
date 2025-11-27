import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { readFileSync } from 'fs';
import path from 'path';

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

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const users = loadUsersData();
    const user = users.find((u: any) => String(u.id) === String(decoded.userId));
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { password, ...u } = user as any;
    const safeUser = {
      _id: String(u.id),
      username: u.username,
      email: u.email,
      fullName: u.full_name || u.fullName || '',
      role: u.role || 'learner',
      phone: u.phone || '',
      country: u.country || '',
      enrolledCourses: (u.enrolled_courses || []).map((x: any) => String(x)),
      completedCourses: (u.completed_courses || []).map((x: any) => String(x)) || [],
      certifications: (u.certification_attempts || []).map((x: any) => String(x)) || [],
      bookmarks: u.bookmarks || [],
      createdAt: u.created_at || u.createdAt,
      updatedAt: u.last_login || u.updatedAt,
    };

    return NextResponse.json({ user: safeUser });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


