import { NextRequest, NextResponse } from 'next/server';
import { saveQRCode } from '@/lib/qr-storage';

export async function POST(request: NextRequest) {
    try {
        const { url } = await request.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        const id = saveQRCode(url);
        const shortUrl = `${request.nextUrl.origin}/r/${id}`;

        return NextResponse.json({ id, shortUrl });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create QR code' }, { status: 500 });
    }
}
