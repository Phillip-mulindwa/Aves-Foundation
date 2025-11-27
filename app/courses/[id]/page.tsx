'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Course } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { BookOpen, Clock, Users, CheckCircle, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchCourse();
    }
  }, [params.id]);

  async function fetchCourse() {
    try {
      const res = await fetch(`/api/courses/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setCourse(data);
        if (user && user.enrolledCourses.includes(data._id)) {
          setEnrolled(true);
        }
      }
    } catch (error) {
      console.error('Failed to fetch course:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleEnroll() {
    if (!user) {
      router.push('/login');
      return;
    }

    try {
      const res = await fetch('/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: course?._id }),
      });

      if (res.ok) {
        toast.success('Successfully enrolled!');
        setEnrolled(true);
      } else {
        const data = await res.json();
        toast.error(data.error || 'Enrollment failed');
      }
    } catch (error) {
      toast.error('Enrollment failed');
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-16 px-4 text-center text-white">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-16 px-4 text-center text-white">Course not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => router.back()}
              className="text-aviation-orange hover:underline mb-4"
            >
              ← Back to Courses
            </button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect rounded-xl p-8 mb-8"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-4xl font-bold text-white mb-4 font-display">{course.title}</h1>
                    <p className="text-gray-400 text-lg">{course.description}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    course.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                    course.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {course.difficulty.toUpperCase()}
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-aviation-orange" />
                    <div>
                      <div className="text-white font-semibold">{course.durationHours} hours</div>
                      <div className="text-gray-400 text-sm">Duration</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-aviation-orange" />
                    <div>
                      <div className="text-white font-semibold">{course.enrolledCount}</div>
                      <div className="text-gray-400 text-sm">Enrolled</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-aviation-orange" />
                    <div>
                      <div className="text-white font-semibold">{course.lessons.length}</div>
                      <div className="text-gray-400 text-sm">Lessons</div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">Skills Covered</h2>
                  <div className="flex flex-wrap gap-2">
                    {course.skillsCovered.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-aviation-orange/20 text-aviation-orange rounded-lg text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-effect rounded-xl p-6 sticky top-24"
              >
                <div className="mb-6">
                  <div className="text-3xl font-bold text-white mb-2">
                    {course.price === 0 ? 'FREE' : formatPrice(course.price)}
                  </div>
                  <div className="text-gray-400">One-time payment</div>
                </div>

                {enrolled ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-green-400 mb-4">
                      <CheckCircle className="w-5 h-5" />
                      <span>You're enrolled</span>
                    </div>
                    <button
                      onClick={() => router.push(`/courses/${course._id}/learn`)}
                      className="w-full px-4 py-3 bg-aviation-orange text-white rounded-lg font-semibold hover:bg-aviation-orange-dark transition-colors"
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleEnroll}
                    className="w-full px-4 py-3 bg-aviation-orange text-white rounded-lg font-semibold hover:bg-aviation-orange-dark transition-colors"
                  >
                    Enroll Now
                  </button>
                )}

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="text-sm text-gray-400 mb-2">Instructor</div>
                  <div className="text-white font-semibold mb-4">{course.instructor}</div>
                </div>

                {course.enrollmentLink && course.enrollmentLink !== '#' && (
                  <div className="mt-4">
                    <a
                      href={course.enrollmentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Visit Institution
                    </a>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// small helper to ensure price formatting (one $ and two decimals for paid courses)
function formatPrice(p: any) {
  if (p === 0 || p === '0' || p === null || p === undefined) return 'FREE';
  const num = typeof p === 'string' ? parseFloat(p.replace(/[^0-9.-]+/g, '')) : Number(p || 0);
  if (Number.isNaN(num)) return 'FREE';
  return `$${num.toFixed(2).replace(/\.00$/, '')}`;
}


