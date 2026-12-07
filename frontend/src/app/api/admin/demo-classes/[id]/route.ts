import { NextRequest, NextResponse } from 'next/server';
import { updateDemoClass, deleteDemoClass } from '@/lib/demoClassesStorage';

export const dynamic = 'force-dynamic';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
    }

    const body = await request.json();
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
    console.error('Error in PUT /api/admin/demo-classes/[id]:', err);
    return NextResponse.json({ message: err?.message || 'Failed to update demo class' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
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
    console.error('Error in DELETE /api/admin/demo-classes/[id]:', err);
    return NextResponse.json({ message: err?.message || 'Failed to delete demo class' }, { status: 500 });
  }
}
