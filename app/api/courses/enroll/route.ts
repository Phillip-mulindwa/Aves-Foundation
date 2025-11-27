import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/middleware';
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

// Load courses from JSON file
function loadCoursesData() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'courses.json');
    const data = readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading courses data:', error);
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

// Save courses data (to update enrolled count)
function saveCoursesData(courses: any[]) {
  try {
    const filePath = path.join(process.cwd(), 'data', 'courses.json');
    writeFileSync(filePath, JSON.stringify(courses, null, 2));
  } catch (error) {
    console.error('Error saving courses data:', error);
  }
}

export const POST = withAuth(async (request, userId) => {
  try {
    const body = await request.json();
    const { courseId } = body;

    const users = loadUsersData();
    // userId may be string from token; compare as number or string
    const user = users.find((u: any) => String(u.id) === String(userId));
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (!user.enrolled_courses) {
      user.enrolled_courses = [];
    }

    if (user.enrolled_courses.includes(courseId)) {
      return NextResponse.json({ error: 'Already enrolled' }, { status: 400 });
    }

    user.enrolled_courses.push(String(courseId));
    saveUsersData(users);

    // update course enrolled count
    const courses = loadCoursesData();
    const course = courses.find((c: any) => String(c.id) === String(courseId));
    if (course) {
      course.enrolled_count = (course.enrolled_count || 0) + 1;
      saveCoursesData(courses);
    }

    return NextResponse.json({ message: 'Enrolled successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
});


