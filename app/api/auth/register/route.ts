import { NextRequest, NextResponse } from 'next/server';
import { Users } from '@/lib/db/models';
import { hashPassword, generateToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password, fullName, role = 'learner', phone, country } = body;

    if (!username || !email || !password || !fullName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const existingUser = await Users.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);
    const user = await Users.create({
      username,
      email,
      password: hashedPassword,
      fullName,
      role,
      phone,
      country,
      enrolledCourses: [],
      completedCourses: [],
      certifications: [],
      bookmarks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const token = generateToken(user._id!, user.role);
    const response = NextResponse.json({ user: { ...user, password: undefined }, token });
    response.cookies.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' });
    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


