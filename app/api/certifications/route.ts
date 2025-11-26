import { NextRequest, NextResponse } from 'next/server';
import { Certifications } from '@/lib/db/models';

export async function GET(request: NextRequest) {
  try {
    const certifications = await Certifications.find({ isActive: true });
    return NextResponse.json(certifications);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


