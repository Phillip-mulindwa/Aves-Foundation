'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Certification } from '@/types';
import { Award, Building2, DollarSign } from 'lucide-react';

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertifications();
  }, []);

  async function fetchCertifications() {
    try {
      const res = await fetch('/api/certifications');
      if (res.ok) {
        const data = await res.json();
        setCertifications(data);
      }
    } catch (error) {
      console.error('Failed to fetch certifications:', error);
    } finally {
      setLoading(false);
    }
  }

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
              Certification <span className="text-gradient">Partners</span>
            </h1>
            <p className="text-xl text-gray-400">Explore professional aviation certifications</p>
          </motion.div>

          {loading ? (
            <div className="text-center text-white py-12">Loading certifications...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6 hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Award className="w-12 h-12 text-aviation-orange group-hover:scale-110 transition-transform" />
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">
                      Active
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-aviation-orange transition-colors">
                    {cert.name}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-400 mb-4">
                    <Building2 className="w-4 h-4" />
                    <span className="text-sm">{cert.partner}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{cert.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-aviation-orange">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold">${cert.cost}</span>
                    </div>
                    <span className="text-gray-400 text-sm">{cert.validityYears} years</span>
                  </div>
                  <Link
                    href={`/certifications/${cert._id}`}
                    className="block w-full text-center px-4 py-2 bg-aviation-orange text-white rounded-lg hover:bg-aviation-orange-dark transition-colors"
                  >
                    View Details
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


