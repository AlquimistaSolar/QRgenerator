// Simple in-memory storage for QR codes (in production, use a database)
interface QRData {
    id: string;
    url: string;
    createdAt: Date;
    clicks: number;
}

const qrStorage = new Map<string, QRData>();

export function generateShortId(): string {
    return Math.random().toString(36).substring(2, 8);
}

export function saveQRCode(url: string): string {
    const id = generateShortId();
    qrStorage.set(id, {
        id,
        url,
        createdAt: new Date(),
        clicks: 0
    });
    return id;
}

export function getQRCode(id: string): QRData | undefined {
    return qrStorage.get(id);
}

export function updateQRCode(id: string, url: string): boolean {
    const qr = qrStorage.get(id);
    if (qr) {
        qr.url = url;
        return true;
    }
    return false;
}

export function incrementClicks(id: string): void {
    const qr = qrStorage.get(id);
    if (qr) {
        qr.clicks++;
    }
}

export function getAllQRCodes(): QRData[] {
    return Array.from(qrStorage.values());
}
