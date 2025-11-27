import { NextRequest, NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import path from 'path';

// Load certifications from JSON file
function loadCertificationsData() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'certifications.json');
    const data = readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading certifications data:', error);
    return [];
  }
}

export async function GET(request: NextRequest) {
  try {
    const certifications = loadCertificationsData();
    const active = certifications.filter((cert: any) => cert.available);
    return NextResponse.json(active);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


