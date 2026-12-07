import { NextRequest, NextResponse } from 'next/server';
import { getActiveDemoClasses } from '@/lib/demoClassesStorage';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const course = searchParams.get('course') || undefined;
    const search = searchParams.get('search') || undefined;

    const items = getActiveDemoClasses({ course, search });
    return NextResponse.json(items, { status: 200 });
  } catch (err: any) {
    console.error('Error in GET /api/demo-classes:', err);
    return NextResponse.json({ message: err?.message || 'Internal Server Error' }, { status: 500 });
  }
}
