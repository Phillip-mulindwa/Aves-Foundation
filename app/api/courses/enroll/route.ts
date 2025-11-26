import { NextRequest, NextResponse } from 'next/server';
import { Users, Courses } from '@/lib/db/models';
import { withAuth } from '@/lib/middleware';

export const POST = withAuth(async (request, userId) => {
  try {
    const body = await request.json();
    const { courseId } = body;

    const user = await Users.findOne({ _id: userId });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (user.enrolledCourses.includes(courseId)) {
      return NextResponse.json({ error: 'Already enrolled' }, { status: 400 });
    }

    await Users.update(userId, {
      enrolledCourses: [...user.enrolledCourses, courseId],
    });

    const course = await Courses.findOne({ _id: courseId });
    if (course) {
      await Courses.update(courseId, {
        enrolledCount: course.enrolledCount + 1,
      });
    }

    return NextResponse.json({ message: 'Enrolled successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
});


