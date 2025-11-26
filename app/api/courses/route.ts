import { NextRequest, NextResponse } from 'next/server';
import { Courses } from '@/lib/db/models';
import { withAuth } from '@/lib/middleware';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    const query: any = { isPublished: true };
    
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;

    const courses = await Courses.find(query);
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
    const course = await Courses.create({
      ...body,
      instructorId: userId,
      enrolledCount: 0,
      rating: 0,
      isPublished: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return NextResponse.json(course);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
});


