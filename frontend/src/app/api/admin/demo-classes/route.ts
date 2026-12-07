import { NextRequest, NextResponse } from 'next/server';
import {
  getAllDemoClasses,
  saveDemoClass,
  updateDemoClass,
  deleteDemoClass,
} from '@/lib/demoClassesStorage';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const course = searchParams.get('course') || undefined;
    const search = searchParams.get('search') || undefined;

    const items = getAllDemoClasses({ course, search });
    return NextResponse.json(items, { status: 200 });
  } catch (err: any) {
    console.error('Error in GET /api/admin/demo-classes:', err);
    return NextResponse.json({ message: err?.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || !body.title.trim()) {
      return NextResponse.json({ message: 'Title is required' }, { status: 422 });
    }
    if (!body.video_url || !body.video_url.trim()) {
      return NextResponse.json({ message: 'Video URL is required' }, { status: 422 });
    }

    const created = saveDemoClass(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Demo class video added successfully.',
        data: created,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('Error in POST /api/admin/demo-classes:', err);
    return NextResponse.json({ message: err?.message || 'Failed to save demo class' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const body = await request.json();
    const idParam = searchParams.get('id') || body.id;
    const id = parseInt(String(idParam), 10);

    if (isNaN(id)) {
      return NextResponse.json({ message: 'Valid Demo Class ID is required' }, { status: 400 });
    }

    const updated = updateDemoClass(id, body);
    if (!updated) {
      return NextResponse.json({ message: 'Demo class not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Demo class video updated successfully.',
      data: updated,
    });
  } catch (err: any) {
    console.error('Error in PUT /api/admin/demo-classes:', err);
    return NextResponse.json({ message: err?.message || 'Failed to update demo class' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    let idParam = searchParams.get('id');
    if (!idParam) {
      const body = await request.json().catch(() => ({}));
      idParam = body?.id;
    }
    const id = parseInt(String(idParam), 10);

    if (isNaN(id)) {
      return NextResponse.json({ message: 'Valid Demo Class ID is required' }, { status: 400 });
    }

    const success = deleteDemoClass(id);
    if (!success) {
      return NextResponse.json({ message: 'Demo class not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Demo class video deleted successfully.',
    });
  } catch (err: any) {
    console.error('Error in DELETE /api/admin/demo-classes:', err);
    return NextResponse.json({ message: err?.message || 'Failed to delete demo class' }, { status: 500 });
  }
}
