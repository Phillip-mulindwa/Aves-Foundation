'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Plane } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    phone: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData);
      toast.success('Account created successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-4"
              >
                <Plane className="w-16 h-16 text-aviation-orange mx-auto" />
              </motion.div>
              <h1 className="text-3xl font-bold text-white mb-2 font-display">Create Account</h1>
              <p className="text-gray-400">Start your aviation journey today</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-aviation-orange"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Username</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-aviation-orange"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-aviation-orange"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={8}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-aviation-orange"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Country (Optional)</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-aviation-orange"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 bg-aviation-orange text-white rounded-lg font-semibold hover:bg-aviation-orange-dark transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <div className="mt-4">
              <div className="text-center text-gray-400 mb-2">Or sign up with</div>
              <div className="flex gap-4 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
                    const redirect = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI || `${window.location.origin}/api/auth/google/callback`;
                    if (!clientId) {
                      toast.error('Google client ID not configured (set NEXT_PUBLIC_GOOGLE_CLIENT_ID)');
                      return;
                    }
                    const scope = encodeURIComponent('openid email profile');
                    const url = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirect)}&scope=${scope}&access_type=offline&prompt=consent`;
                    window.location.href = url;
                  }}
                  className="px-4 py-2 rounded-lg bg-white/6 text-white hover:bg-white/10 transition"
                >
                  <svg className="inline-block mr-2" width="18" height="18" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 8.9 3.2l6.6-6.6C35.2 2.9 29.9 1 24 1 14.9 1 7.4 6.4 3.6 14.1l7.9 6.1C12.9 16 18 9.5 24 9.5z"/>
                  </svg>
                  Google
                </button>
              </div>
            </div>

            <p className="text-center text-gray-400 mt-6">
              Already have an account?{' '}
              <Link href="/login" className="text-aviation-orange hover:underline">
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}


