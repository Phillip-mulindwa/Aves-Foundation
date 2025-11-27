import { NextRequest, NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import path from 'path';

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

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const raw = loadCoursesData();
    const courseId = parseInt(params.id);
    const c = raw.find((c: any) => Number(c.id) === courseId);
    const course = c
      ? {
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
        }
      : null;
    
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }
    return NextResponse.json(course);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


