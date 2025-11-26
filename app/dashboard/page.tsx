'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { BookOpen, Award, TrendingUp, Clock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedCourses: 0,
    certifications: 0,
    progress: 0,
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-white mb-2 font-display">
              Welcome back, {user.fullName}!
            </h1>
            <p className="text-gray-400 mb-8">Here's your learning overview</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Enrolled Courses', value: stats.enrolledCourses, icon: BookOpen, color: 'text-aviation-orange' },
              { label: 'Completed', value: stats.completedCourses, icon: Award, color: 'text-green-400' },
              { label: 'Certifications', value: stats.certifications, icon: TrendingUp, color: 'text-blue-400' },
              { label: 'Progress', value: `${stats.progress}%`, icon: Clock, color: 'text-yellow-400' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-6 rounded-xl"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-effect p-6 rounded-xl"
            >
              <h2 className="text-2xl font-bold text-white mb-4">My Courses</h2>
              <p className="text-gray-400 mb-4">You haven't enrolled in any courses yet.</p>
              <Link
                href="/courses"
                className="inline-block px-6 py-3 bg-aviation-orange text-white rounded-lg hover:bg-aviation-orange-dark transition-colors"
              >
                Browse Courses
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-effect p-6 rounded-xl"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  href="/certifications"
                  className="block px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-white transition-colors"
                >
                  View Certifications
                </Link>
                <Link
                  href="/jobs"
                  className="block px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-white transition-colors"
                >
                  Browse Jobs
                </Link>
                <Link
                  href="/community"
                  className="block px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-white transition-colors"
                >
                  Join Community
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}


