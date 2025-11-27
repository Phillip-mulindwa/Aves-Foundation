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
    
    let raw = loadCoursesData();

    // normalize shape to what the frontend expects
    let courses = raw.map((c: any) => ({
      _id: String(c.id),
      id: c.id,
      title: c.title,
      description: c.description,
      instructor: c.instructor || c.instructorName || 'TBA',
      durationHours: c.duration_hours || c.durationHours || 0,
      difficulty: c.difficulty || 'beginner',
      category: c.category || 'General',
      skillsCovered: c.skills_covered || c.skillsCovered || [],
      price: typeof c.price === 'string' ? parseFloat(c.price.replace(/[^0-9.-]+/g, '')) : (c.price || 0),
      available: c.available !== false,
      enrolledCount: c.enrolled_count || c.enrolledCount || 0,
      lessons: c.lessons || [],
      imageUrl: c.imageUrl || c.image || '',
      institution: c.institution || 'Aves Foundation',
      institutionUrl: c.institution_url || c.institutionUrl || '#',
      enrollmentLink: c.enrollment_link || c.enrollmentLink || '#',
    }));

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


