import { redirect } from 'next/navigation';
import { getQRCode, incrementClicks } from '@/lib/qr-storage';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function RedirectPage({ params }: PageProps) {
    const { id } = await params;
    const qr = getQRCode(id);

    if (!qr) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-surface">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">QR Code Not Found</h1>
                    <p className="text-secondary">This QR code does not exist or has been deleted.</p>
                </div>
            </div>
        );
    }

    incrementClicks(id);
    redirect(qr.url);
}
