import { NextRequest, NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import path from 'path';
import { withAuth } from '@/lib/middleware';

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

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    
    let courses = loadCoursesData();
    
    if (category) {
      courses = courses.filter((course: any) => course.category === category);
    }
    if (difficulty) {
      courses = courses.filter((course: any) => course.difficulty === difficulty);
    }

    return NextResponse.json(courses);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export const POST = withAuth(async (request, userId, role) => {
  if (role !== 'admin' && role !== 'trainer') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await request.json();
    // For now, return success but note that write operations require database integration
    const newCourse = {
      ...body,
      id: Date.now(),
      instructorId: userId,
      enrolledCount: 0,
      rating: 0,
      available: true,
    };
    return NextResponse.json(newCourse);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
});


