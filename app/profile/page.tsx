'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin } from 'lucide-react';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-16 px-4 text-center text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-xl p-8"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 bg-aviation-orange rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2 font-display">{user.fullName}</h1>
                <p className="text-gray-400">@{user.username}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-aviation-orange/20 text-aviation-orange rounded-full text-sm font-semibold">
                  {user.role.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-aviation-orange" />
                <div>
                  <div className="text-gray-400 text-sm">Email</div>
                  <div className="text-white">{user.email}</div>
                </div>
              </div>
              {user.phone && (
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-aviation-orange" />
                  <div>
                    <div className="text-gray-400 text-sm">Phone</div>
                    <div className="text-white">{user.phone}</div>
                  </div>
                </div>
              )}
              {user.country && (
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-aviation-orange" />
                  <div>
                    <div className="text-gray-400 text-sm">Country</div>
                    <div className="text-white">{user.country}</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}


