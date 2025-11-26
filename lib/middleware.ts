import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './auth';
import { UserRole } from '@/types';

export function withAuth(handler: (req: NextRequest, userId: string, role: UserRole) => Promise<NextResponse>) {
  return async (req: NextRequest) => {
    const token = req.cookies.get('token')?.value || req.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    return handler(req, decoded.userId, decoded.role);
  };
}

export function withRole(allowedRoles: UserRole[]) {
  return (handler: (req: NextRequest, userId: string, role: UserRole) => Promise<NextResponse>) => {
    return withAuth(async (req, userId, role) => {
      if (!allowedRoles.includes(role)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
      return handler(req, userId, role);
    });
  };
}


