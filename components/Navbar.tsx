'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Plane, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect border-b border-aviation-orange/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Plane className="w-8 h-8 text-aviation-orange" />
            </motion.div>
            <span className="text-xl font-bold text-gradient font-display">
              Aves Foundation
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/courses" className="text-white hover:text-aviation-orange transition-colors">
              Courses
            </Link>
            <Link href="/certifications" className="text-white hover:text-aviation-orange transition-colors">
              Certifications
            </Link>
            <Link href="/jobs" className="text-white hover:text-aviation-orange transition-colors">
              Jobs
            </Link>
            <Link href="/community" className="text-white hover:text-aviation-orange transition-colors">
              Community
            </Link>
            {user ? (
              <>
                <Link href="/dashboard" className="text-white hover:text-aviation-orange transition-colors">
                  Dashboard
                </Link>
                <Link href="/profile" className="text-white hover:text-aviation-orange transition-colors">
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-aviation-orange text-white rounded-lg hover:bg-aviation-orange-dark transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-white hover:text-aviation-orange transition-colors">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-aviation-orange text-white rounded-lg hover:bg-aviation-orange-dark transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-effect border-t border-aviation-orange/20"
        >
          <div className="px-4 py-4 space-y-4">
            <Link href="/courses" className="block text-white hover:text-aviation-orange">Courses</Link>
            <Link href="/certifications" className="block text-white hover:text-aviation-orange">Certifications</Link>
            <Link href="/jobs" className="block text-white hover:text-aviation-orange">Jobs</Link>
            <Link href="/community" className="block text-white hover:text-aviation-orange">Community</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="block text-white hover:text-aviation-orange">Dashboard</Link>
                <Link href="/profile" className="block text-white hover:text-aviation-orange">Profile</Link>
                <button onClick={logout} className="block w-full text-left text-white hover:text-aviation-orange">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-white hover:text-aviation-orange">Login</Link>
                <Link href="/register" className="block text-white hover:text-aviation-orange">Sign Up</Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}


