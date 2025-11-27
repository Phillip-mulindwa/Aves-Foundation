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
    const raw = loadCertificationsData();
    const certifications = raw
      .filter((c: any) => c.available !== false)
      .map((c: any) => ({
        _id: String(c.id),
        id: c.id,
        name: c.name,
        partner: c.partner,
        description: c.description,
        requiredCourses: (c.required_courses || []).map((x: any) => String(x)),
        minimumScore: c.minimum_match_score || c.minimumScore || 0,
        requirements: c.requirements || [],
        validityYears: c.validity_years || c.validityYears || 0,
        cost: typeof c.cost === 'string' ? parseFloat(c.cost.replace(/[^0-9.-]+/g, '')) : (c.cost || 0),
        available: c.available !== false,
      }));

    return NextResponse.json(certifications);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


