'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Plane, BookOpen, Award, Briefcase, Users, TrendingUp, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Hero Image Background */}
          <div className="absolute inset-0 -z-10">
            {/* Image Container */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-60 hero-background"
              style={{
                backgroundImage: `url('/hero-aviation.svg')`,
              }}
            />
            {/* Dark Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
            {/* Accent Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-aviation-orange/20 to-transparent opacity-40" />
          </div>

        {/* Floating Plane Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/2 left-1/4 opacity-10"
            animate={{
              x: [0, 200, 0],
              y: [0, -60, 0],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          >
            <Plane className="w-32 h-32 text-aviation-orange" />
          </motion.div>
          <motion.div
            className="absolute top-1/3 right-1/4 opacity-5"
            animate={{
              x: [0, -150, 0],
              y: [0, 80, 0],
              rotate: [0, -5, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            <Plane className="w-40 h-40 text-white" />
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Plane className="w-20 h-20 text-aviation-orange mx-auto" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display">
              <span className="text-gradient">Empowering</span>
              <br />
              <span className="text-white">African Aviation Talent</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Access world-class aviation training, courses, and certification opportunities
              designed to launch your career in the skies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="px-8 py-4 bg-aviation-orange text-white rounded-lg font-semibold hover:bg-aviation-orange-dark transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/courses"
                className="px-8 py-4 glass-effect text-white rounded-lg font-semibold hover:bg-white/10 transition-all border border-white/20"
              >
                Browse Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Active Learners', value: '2,500+', icon: Users },
              { label: 'Courses', value: '50+', icon: BookOpen },
              { label: 'Certifications', value: '15+', icon: Award },
              { label: 'Job Placements', value: '800+', icon: Briefcase },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-aviation-orange mx-auto mb-4" />
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
              Why Choose <span className="text-gradient">Aves Foundation</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to build a successful career in aviation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Comprehensive Courses',
                description: 'From fundamentals to advanced pilot training, courses for every level.',
                color: 'text-aviation-orange',
              },
              {
                icon: Award,
                title: 'Certification Support',
                description: 'Get matched with certifications and track your progress.',
                color: 'text-aviation-orange',
              },
              {
                icon: TrendingUp,
                title: 'Career Growth',
                description: 'Connect with job opportunities and advance your aviation career.',
                color: 'text-aviation-orange',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect p-8 rounded-2xl hover:bg-white/10 transition-all group"
              >
                <feature.icon className={`w-12 h-12 ${feature.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-aviation-orange/20 to-aviation-orange/5" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              Ready to <span className="text-gradient">Take Flight</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of learners building their careers in aviation
            </p>
            <Link
              href="/register"
              className="inline-block px-8 py-4 bg-aviation-orange text-white rounded-lg font-semibold hover:bg-aviation-orange-dark transition-all transform hover:scale-105"
            >
              Start Your Journey Today
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 Aves Foundation. Empowering Aviation Talent in Africa.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


