'use client';

import { useEffect, useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Course } from '@/types';
import {
	BookOpen,
	Clock,
	Users,
	Zap,
	Wind,
	Radio,
	AlertTriangle,
	Compass,
	Wrench,
} from 'lucide-react';

const getCategoryIcon = (category: string) => {
	const icons: Record<string, any> = {
		Fundamentals: Zap,
		'Aircraft Systems': Wind,
		'Air Traffic Control': Radio,
		Safety: AlertTriangle,
		'Pilot Training': Compass,
		Maintenance: Wrench,
	};
	return icons[category] || BookOpen;
};

const getCategoryAnimation = (category: string) => {
	// animations are applied only to the fallback icon (not to real course images)
	const animations: Record<string, any> = {
		Fundamentals: {
			animate: { scale: [1, 1.04, 1] },
			transition: { duration: 4, repeat: Infinity },
		},
		'Aircraft Systems': {
			// subtle vertical movement for system icon (no continuous rotation)
			animate: { y: [0, 6, 0] },
			transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
		},
		'Air Traffic Control': {
			animate: { opacity: [0.35, 1, 0.35], scale: [0.9, 1.08, 0.9] },
			transition: { duration: 5, repeat: Infinity },
		},
		Safety: {
			animate: { scale: [1, 1.08, 1] },
			transition: { duration: 2.5, repeat: Infinity },
		},
		'Pilot Training': {
			animate: { y: [0, -14, 0] },
			transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
		},
		Maintenance: {
			animate: { rotate: [0, -3, 3, -3, 0] },
			transition: { duration: 4, repeat: Infinity },
		},
	};
	return animations[category] || { animate: {}, transition: {} };
};

export default function CoursesPage() {
	const [courses, setCourses] = useState<Course[]>([]);
	const [loading, setLoading] = useState(true);
	const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
	const [filters, setFilters] = useState({ difficulty: 'all', category: 'all' });

	const categories = useMemo(
		() => ['Fundamentals', 'Aircraft Systems', 'Air Traffic Control', 'Safety', 'Pilot Training', 'Maintenance'],
		[]
	);

	const difficulties = useMemo(() => ['beginner', 'intermediate', 'advanced'], []);

	useEffect(() => {
		fetchCourses();
	}, []);

	useEffect(() => {
		let filtered = courses;
		if (filters.difficulty !== 'all') {
			filtered = filtered.filter(c => c.difficulty === filters.difficulty);
		}
		if (filters.category !== 'all') {
			filtered = filtered.filter(c => c.category === filters.category);
		}
		setFilteredCourses(filtered);
	}, [filters, courses]);

	async function fetchCourses() {
		try {
			const res = await fetch('/api/courses');
			const data = await res.json();
			setCourses(data);
			setFilteredCourses(data);
		} catch (error) {
			console.error('Failed to fetch courses:', error);
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="min-h-screen">
			<Navbar />
			<div className="pt-24 pb-16 px-4">
				<div className="max-w-7xl mx-auto">
					<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
						<h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
							Course <span className="text-gradient">Library</span>
						</h1>
						<p className="text-xl text-gray-400">Explore our comprehensive aviation training programs</p>
					</motion.div>

					{/* Filters */}
					<div className="mb-8 flex flex-col sm:flex-row gap-4">
						<div className="flex-1">
							<label className="block text-sm text-gray-400 mb-2">Difficulty</label>
							<div className="relative">
								<select
									value={filters.difficulty}
									onChange={e => setFilters({ ...filters, difficulty: e.target.value })}
									className="appearance-none w-full px-4 py-2 bg-[rgba(10,10,10,0.6)] border border-white/10 rounded-lg text-white transition-colors"
								>
									<option value="all">All Levels</option>
									{difficulties.map(d => (
										<option key={d} value={d}>
											{d.charAt(0).toUpperCase() + d.slice(1)}
										</option>
									))}
								</select>
								<div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
									<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M6 9l6 6 6-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
									</svg>
								</div>
							</div>
						</div>
						<div className="flex-1">
							<label className="block text-sm text-gray-400 mb-2">Category</label>
							<div className="relative">
								<select
									value={filters.category}
									onChange={e => setFilters({ ...filters, category: e.target.value })}
									className="appearance-none w-full px-4 py-2 bg-[rgba(10,10,10,0.6)] border border-white/10 rounded-lg text-white transition-colors"
								>
									<option value="all">All Categories</option>
									{categories.map(c => (
										<option key={c} value={c}>
											{c}
										</option>
									))}
								</select>
								<div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
									<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M6 9l6 6 6-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
									</svg>
								</div>
							</div>
						</div>
					</div>

					{loading ? (
						<div className="text-center text-white py-12">Loading courses...</div>
					) : (
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
							{filteredCourses.map((course, index) => {
								const categoryClassMap: Record<string, string> = {
									'Fundamentals': 'category-fundamentals',
									'Aircraft Systems': 'category-aircraft',
									'Air Traffic Control': 'category-atc',
									'Safety': 'category-safety',
									'Pilot Training': 'category-pilot',
									'Maintenance': 'category-maintenance',
								};
								const catClass = categoryClassMap[course.category] || 'category-fundamentals';

								return (
									<motion.div
										key={course._id}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: (index % 6) * 0.05 }}
										whileHover={{ y: -8 }}
										className="glass-effect rounded-xl overflow-hidden hover:bg-white/10 transition-all group gpu-accelerated"
									>
										<div className={`h-48 bg-gradient-to-br from-aviation-orange/20 to-aviation-orange/5 relative overflow-hidden ${catClass}`}>
											{course.imageUrl ? (
												// eslint-disable-next-line @next/next/no-img-element
												<img
													src={course.imageUrl}
													alt={course.title}
													className="w-full h-full object-cover"
													onError={(e: any) => {
														// hide broken image by replacing with empty src and let fallback show via dataset
														e.currentTarget.style.display = 'none';
														const parent = e.currentTarget.parentElement as HTMLElement | null;
														if (parent) parent.dataset.imageError = 'true';
													}}
												/>
											) : (
												<div className="w-full h-full flex items-center justify-center relative" data-image-error="true">
													<motion.div {...getCategoryAnimation(course.category || 'Fundamentals')}>
														{(() => {
															const IconComponent = getCategoryIcon(course.category || 'Fundamentals');
															return <IconComponent className="w-20 h-20 text-aviation-orange/70" />;
														})()}
													</motion.div>
													<div className="absolute inset-0 bg-gradient-to-t from-aviation-orange/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
												</div>
											)}
											<div className="absolute top-4 right-4">
												<span
													className={`px-3 py-1 rounded-full text-xs font-semibold ${
														course.difficulty === 'beginner'
															? 'bg-green-500/20 text-green-400'
															: course.difficulty === 'intermediate'
															? 'bg-yellow-500/20 text-yellow-400'
															: 'bg-red-500/20 text-red-400'
													}`}
												>
													{String(course.difficulty || 'N/A').toUpperCase()}
												</span>
											</div>
										</div>
										<div className="p-6">
											<h3 className="text-lg font-bold text-white mb-2 group-hover:text-aviation-orange transition-colors line-clamp-2">
												{course.title}
											</h3>
											<p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
											<div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
												<div className="flex items-center gap-1">
													<Clock className="w-4 h-4" />
													{course.durationHours}h
												</div>
												<div className="flex items-center gap-1">
													<Users className="w-4 h-4" />
													{course.enrolledCount}
												</div>
											</div>
											<Link
												href={`/courses/${course._id}`}
												className="block w-full text-center px-4 py-2 bg-aviation-orange text-white rounded-lg hover:bg-aviation-orange-dark transition-colors text-sm font-semibold"
											>
												View Course
											</Link>
										</div>
									</motion.div>
								);
							})}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}




