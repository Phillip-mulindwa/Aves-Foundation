export type UserRole = 'admin' | 'learner' | 'trainer';

export interface User {
  _id?: string;
  username: string;
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  country?: string;
  avatar?: string;
  enrolledCourses: string[];
  completedCourses: string[];
  certifications: string[];
  bookmarks: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  _id?: string;
  title: string;
  description: string;
  instructor: string;
  instructorId: string;
  durationHours: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  skillsCovered: string[];
  price: number;
  imageUrl: string;
  institution?: string;
  institutionUrl?: string;
  enrollmentLink?: string;
  lessons: string[];
  enrolledCount: number;
  rating: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  _id?: string;
  courseId: string;
  title: string;
  content: string;
  videoUrl?: string;
  duration: number;
  order: number;
  resources: string[];
  quiz?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Progress {
  _id?: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  progress: number;
  timeSpent: number;
  lastAccessed: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Certification {
  _id?: string;
  name: string;
  partner: string;
  partnerId: string;
  description: string;
  requiredCourses: string[];
  minimumScore: number;
  validityYears: number;
  cost: number;
  requirements: string[];
  imageUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Partner {
  _id?: string;
  name: string;
  description: string;
  logoUrl: string;
  website: string;
  certifications: string[];
  contactEmail: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobListing {
  _id?: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  salary?: string;
  type: 'full-time' | 'part-time' | 'contract';
  postedBy: string;
  applications: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Discussion {
  _id?: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  courseId?: string;
  replies: Reply[];
  upvotes: string[];
  tags: string[];
  isPinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Reply {
  _id?: string;
  content: string;
  authorId: string;
  authorName: string;
  upvotes: string[];
  createdAt: Date;
}

export interface Notification {
  _id?: string;
  userId: string;
  type: 'course' | 'certification' | 'job' | 'message' | 'system';
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: Date;
}

export interface Quiz {
  _id?: string;
  lessonId: string;
  questions: Question[];
  passingScore: number;
  timeLimit?: number;
  createdAt: Date;
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface SkillAssessment {
  _id?: string;
  userId: string;
  skill: string;
  score: number;
  maxScore: number;
  completedAt: Date;
}


