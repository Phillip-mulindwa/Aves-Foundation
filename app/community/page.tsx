'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CommunityPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const res = await fetch('/api/community');
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error('Failed to load forum posts', error);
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
              Community <span className="text-gradient">Forum</span>
            </h1>
            <p className="text-xl text-gray-400">Connect with fellow aviation enthusiasts</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="glass-effect p-6 rounded-xl">
                <h2 className="text-2xl font-bold text-white mb-4">Recent Posts</h2>
                {loading ? (
                  <div className="text-gray-400">Loading posts...</div>
                ) : posts.length === 0 ? (
                  <div className="text-gray-400">No posts yet. Be the first to post!</div>
                ) : (
                  <div className="space-y-6">
                    {posts.map((p) => (
                      <div key={p.id} className="p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-white font-semibold">{p.title}</div>
                            <div className="text-sm text-gray-400">by {p.author} • {new Date(p.created_at).toLocaleDateString()}</div>
                          </div>
                        </div>
                        <div className="mt-3 text-gray-300">{p.content}</div>
                        {p.tags && p.tags.length > 0 && (
                          <div className="mt-3 text-sm text-aviation-orange">Tags: {p.tags.join(', ')}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <aside className="lg:col-span-1">
              <div className="glass-effect p-6 rounded-xl sticky top-24">
                <h3 className="text-xl font-bold text-white mb-3">Scholarships</h3>
                <p className="text-gray-400 mb-4">Find scholarships, funding calls and application tips shared by the community.</p>
                <div className="space-y-3">
                  {posts.filter(p => p.tags && p.tags.includes('scholarship')).length === 0 ? (
                    <div className="text-gray-400">No scholarship posts yet.</div>
                  ) : (
                    posts.filter(p => p.tags && p.tags.includes('scholarship')).map(s => (
                      <div key={s.id} className="p-3 bg-white/5 rounded-lg">
                        <div className="text-white font-semibold">{s.title}</div>
                        <div className="text-sm text-gray-400">by {s.author}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}


