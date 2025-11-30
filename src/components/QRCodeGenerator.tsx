'use client';

import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import QRCodeStyling, {
    Options,
    FileExtension
} from 'qr-code-styling';
import { toPng, toJpeg, toSvg } from 'html-to-image';

interface QRCodeGeneratorProps {
    options: Options;
    bottomText?: string;
    bottomTextColor?: string;
}

export interface QRCodeHandle {
    download: (extension: FileExtension) => void;
}

const QRCodeGenerator = forwardRef<QRCodeHandle, QRCodeGeneratorProps>(({ options, bottomText, bottomTextColor = '#000000' }, ref) => {
    const divRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [qrCode] = useState<QRCodeStyling>(new QRCodeStyling(options));

    useImperativeHandle(ref, () => ({
        download: async (extension: FileExtension) => {
            if (!containerRef.current) return;

            try {
                let dataUrl = '';
                const config = { quality: 1.0, backgroundColor: options.backgroundOptions?.color || '#ffffff' };

                switch (extension) {
                    case 'png':
                        dataUrl = await toPng(containerRef.current, config);
                        break;
                    case 'jpeg':
                        dataUrl = await toJpeg(containerRef.current, config);
                        break;
                    case 'svg':
                        dataUrl = await toSvg(containerRef.current, config);
                        break;
                    default:
                        dataUrl = await toPng(containerRef.current, config);
                }

                const link = document.createElement('a');
                link.download = `qr-code.${extension}`;
                link.href = dataUrl;
                link.click();
            } catch (err) {
                console.error('Could not generate image', err);
            }
        }
    }));

    useEffect(() => {
        if (divRef.current) {
            qrCode.append(divRef.current);
        }
    }, [qrCode]);

    useEffect(() => {
        if (!qrCode) return;
        qrCode.update(options);
    }, [qrCode, options]);

    return (
        <div className="flex justify-center items-center p-8 bg-surface rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div
                ref={containerRef}
                className="flex flex-col items-center p-6"
                style={{ backgroundColor: options.backgroundOptions?.color || '#ffffff' }}
            >
                <div ref={divRef} />
                {bottomText && (
                    <p
                        className="mt-4 font-bold text-xl text-center"
                        style={{ color: bottomTextColor, fontFamily: 'sans-serif' }}
                    >
                        {bottomText}
                    </p>
                )}
            </div>
        </div>
    );
});

QRCodeGenerator.displayName = 'QRCodeGenerator';

export default QRCodeGenerator;
