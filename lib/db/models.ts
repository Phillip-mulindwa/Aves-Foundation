import { getDatabase } from '../mongodb';
import { ObjectId } from 'mongodb';
import type {
  User,
  Course,
  Lesson,
  Progress,
  Certification,
  Partner,
  JobListing,
  Discussion,
  Notification,
  Quiz,
} from '@/types';

function toObjectId(id: string | ObjectId): ObjectId {
  return typeof id === 'string' ? new ObjectId(id) : id;
}

export const Users = {
  async findOne(query: any): Promise<User | null> {
    const db = await getDatabase();
    if (query._id && typeof query._id === 'string') {
      query._id = new ObjectId(query._id);
    }
    const user = await db.collection('users').findOne(query);
    if (!user) return null;
    return { ...user, _id: user._id.toString() } as User;
  },
  async find(query: any = {}): Promise<User[]> {
    const db = await getDatabase();
    if (query._id && typeof query._id === 'string') {
      query._id = new ObjectId(query._id);
    }
    const users = await db.collection('users').find(query).toArray();
    return users.map(u => ({ ...u, _id: u._id.toString() })) as User[];
  },
  async create(user: Omit<User, '_id'>): Promise<User> {
    const db = await getDatabase();
    const result = await db.collection('users').insertOne(user as any);
    return { ...user, _id: result.insertedId.toString() } as User;
  },
  async update(id: string, updates: Partial<User>): Promise<void> {
    const db = await getDatabase();
    await db.collection('users').updateOne({ _id: new ObjectId(id) }, { $set: updates });
  },
  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.collection('users').deleteOne({ _id: new ObjectId(id) });
  },
};

export const Courses = {
  async findOne(query: any): Promise<Course | null> {
    const db = await getDatabase();
    if (query._id && typeof query._id === 'string') {
      query._id = new ObjectId(query._id);
    }
    const course = await db.collection('courses').findOne(query);
    if (!course) return null;
    return { ...course, _id: course._id.toString() } as Course;
  },
  async find(query: any = {}): Promise<Course[]> {
    const db = await getDatabase();
    if (query._id && typeof query._id === 'string') {
      query._id = new ObjectId(query._id);
    }
    const courses = await db.collection('courses').find(query).toArray();
    return courses.map(c => ({ ...c, _id: c._id.toString() })) as Course[];
  },
  async create(course: Omit<Course, '_id'>): Promise<Course> {
    const db = await getDatabase();
    const result = await db.collection('courses').insertOne(course as any);
    return { ...course, _id: result.insertedId.toString() } as Course;
  },
  async update(id: string, updates: Partial<Course>): Promise<void> {
    const db = await getDatabase();
    await db.collection('courses').updateOne({ _id: new ObjectId(id) }, { $set: updates });
  },
  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.collection('courses').deleteOne({ _id: new ObjectId(id) });
  },
};

export const Lessons = {
  async findOne(query: any): Promise<Lesson | null> {
    const db = await getDatabase();
    return db.collection<Lesson>('lessons').findOne(query);
  },
  async find(query: any = {}): Promise<Lesson[]> {
    const db = await getDatabase();
    return db.collection<Lesson>('lessons').find(query).sort({ order: 1 }).toArray();
  },
  async create(lesson: Omit<Lesson, '_id'>): Promise<Lesson> {
    const db = await getDatabase();
    const result = await db.collection<Lesson>('lessons').insertOne(lesson as any);
    return { ...lesson, _id: result.insertedId.toString() } as Lesson;
  },
  async update(id: string, updates: Partial<Lesson>): Promise<void> {
    const db = await getDatabase();
    await db.collection('lessons').updateOne({ _id: id }, { $set: updates });
  },
  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.collection('lessons').deleteOne({ _id: id });
  },
};

export const ProgressModel = {
  async findOne(query: any): Promise<Progress | null> {
    const db = await getDatabase();
    return db.collection<Progress>('progress').findOne(query);
  },
  async find(query: any = {}): Promise<Progress[]> {
    const db = await getDatabase();
    return db.collection<Progress>('progress').find(query).toArray();
  },
  async create(progress: Omit<Progress, '_id'>): Promise<Progress> {
    const db = await getDatabase();
    const result = await db.collection<Progress>('progress').insertOne(progress as any);
    return { ...progress, _id: result.insertedId.toString() } as Progress;
  },
  async update(id: string, updates: Partial<Progress>): Promise<void> {
    const db = await getDatabase();
    await db.collection('progress').updateOne({ _id: id }, { $set: updates });
  },
};

export const Certifications = {
  async findOne(query: any): Promise<Certification | null> {
    const db = await getDatabase();
    if (query._id && typeof query._id === 'string') {
      query._id = new ObjectId(query._id);
    }
    const cert = await db.collection('certifications').findOne(query);
    if (!cert) return null;
    return { ...cert, _id: cert._id.toString() } as Certification;
  },
  async find(query: any = {}): Promise<Certification[]> {
    const db = await getDatabase();
    if (query._id && typeof query._id === 'string') {
      query._id = new ObjectId(query._id);
    }
    const certs = await db.collection('certifications').find(query).toArray();
    return certs.map(c => ({ ...c, _id: c._id.toString() })) as Certification[];
  },
  async create(cert: Omit<Certification, '_id'>): Promise<Certification> {
    const db = await getDatabase();
    const result = await db.collection('certifications').insertOne(cert as any);
    return { ...cert, _id: result.insertedId.toString() } as Certification;
  },
  async update(id: string, updates: Partial<Certification>): Promise<void> {
    const db = await getDatabase();
    await db.collection('certifications').updateOne({ _id: new ObjectId(id) }, { $set: updates });
  },
};

export const Partners = {
  async findOne(query: any): Promise<Partner | null> {
    const db = await getDatabase();
    return db.collection<Partner>('partners').findOne(query);
  },
  async find(query: any = {}): Promise<Partner[]> {
    const db = await getDatabase();
    return db.collection<Partner>('partners').find(query).toArray();
  },
  async create(partner: Omit<Partner, '_id'>): Promise<Partner> {
    const db = await getDatabase();
    const result = await db.collection<Partner>('partners').insertOne(partner as any);
    return { ...partner, _id: result.insertedId.toString() } as Partner;
  },
};

export const Jobs = {
  async findOne(query: any): Promise<JobListing | null> {
    const db = await getDatabase();
    return db.collection<JobListing>('jobs').findOne(query);
  },
  async find(query: any = {}): Promise<JobListing[]> {
    const db = await getDatabase();
    return db.collection<JobListing>('jobs').find(query).toArray();
  },
  async create(job: Omit<JobListing, '_id'>): Promise<JobListing> {
    const db = await getDatabase();
    const result = await db.collection<JobListing>('jobs').insertOne(job as any);
    return { ...job, _id: result.insertedId.toString() } as JobListing;
  },
};

export const Discussions = {
  async findOne(query: any): Promise<Discussion | null> {
    const db = await getDatabase();
    return db.collection<Discussion>('discussions').findOne(query);
  },
  async find(query: any = {}): Promise<Discussion[]> {
    const db = await getDatabase();
    return db.collection<Discussion>('discussions').find(query).sort({ createdAt: -1 }).toArray();
  },
  async create(discussion: Omit<Discussion, '_id'>): Promise<Discussion> {
    const db = await getDatabase();
    const result = await db.collection<Discussion>('discussions').insertOne(discussion as any);
    return { ...discussion, _id: result.insertedId.toString() } as Discussion;
  },
};

export const Notifications = {
  async find(query: any = {}): Promise<Notification[]> {
    const db = await getDatabase();
    return db.collection<Notification>('notifications').find(query).sort({ createdAt: -1 }).toArray();
  },
  async create(notification: Omit<Notification, '_id'>): Promise<Notification> {
    const db = await getDatabase();
    const result = await db.collection<Notification>('notifications').insertOne(notification as any);
    return { ...notification, _id: result.insertedId.toString() } as Notification;
  },
  async markAsRead(id: string): Promise<void> {
    const db = await getDatabase();
    await db.collection('notifications').updateOne({ _id: id }, { $set: { read: true } });
  },
};

