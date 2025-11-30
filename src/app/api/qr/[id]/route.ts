import { NextRequest, NextResponse } from 'next/server';
import { getQRCode, updateQRCode } from '@/lib/qr-storage';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const qr = getQRCode(id);

    if (!qr) {
        return NextResponse.json({ error: 'QR code not found' }, { status: 404 });
    }

    return NextResponse.json(qr);
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const { url } = await request.json();

    if (!url) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const success = updateQRCode(id, url);

    if (!success) {
        return NextResponse.json({ error: 'QR code not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
}
