'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, DollarSign, Clock } from 'lucide-react';

export default function JobsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
              Aviation <span className="text-gradient">Job Board</span>
            </h1>
            <p className="text-xl text-gray-400">Find your next career opportunity</p>
          </motion.div>

          <div className="text-center text-white py-12">
            <Briefcase className="w-16 h-16 text-aviation-orange mx-auto mb-4" />
            <p className="text-gray-400">Job listings coming soon!</p>
          </div>
        </div>
      </div>
    </div>
  );
}


