'use client';

import React, { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { QRCodeHandle } from '@/components/QRCodeGenerator';
import Controls from '@/components/Controls';
import { Options } from 'qr-code-styling';
import { Download, User, Link2, Save, Copy, Check } from 'lucide-react';

const QRCodeGenerator = dynamic(() => import('@/components/QRCodeGenerator'), {
  ssr: false,
  loading: () => <div className="w-[300px] h-[300px] bg-gray-100 rounded-xl animate-pulse flex items-center justify-center text-gray-400">Loading QR...</div>
});

export default function Home() {
  const [options, setOptions] = useState<Options>({
    width: 300,
    height: 300,
    type: 'svg',
    data: 'https://example.com',
    image: '',
    dotsOptions: { color: '#000000', type: 'rounded' },
    backgroundOptions: { color: '#ffffff' },
    imageOptions: { crossOrigin: 'anonymous', margin: 10 },
    cornersSquareOptions: { type: 'extra-rounded', color: '#000000' },
    cornersDotOptions: { type: 'dot', color: '#000000' }
  });
  const [bottomText, setBottomText] = useState('Scan Me');
  const [bottomTextColor, setBottomTextColor] = useState('#000000');
  const [isDynamic, setIsDynamic] = useState(false);
  const [shortUrl, setShortUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const qrRef = useRef<QRCodeHandle>(null);

  const handleDownload = (ext: 'png' | 'jpeg' | 'svg') => {
    qrRef.current?.download(ext);
  };

  const handleSave = async () => {
    if (!isDynamic) {
      // For static QR, just download
      handleDownload('png');
      return;
    }

    // For dynamic QR, create a short URL
    setIsSaving(true);
    try {
      const response = await fetch('/api/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: options.data })
      });

      if (response.ok) {
        const data = await response.json();
        setShortUrl(data.shortUrl);
        // Update QR to point to short URL
        setOptions(prev => ({ ...prev, data: data.shortUrl }));
      }
    } catch (error) {
      console.error('Failed to save QR code:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="h-screen flex flex-col bg-surface overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shrink-0 z-20 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary/30">Q</div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">QR SaaS</h1>
        </div>
        <button className="btn btn-primary gap-2 shadow-lg shadow-primary/20">
          <User size={18} />
          Login / Sign Up
        </button>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-full md:w-[400px] bg-white border-r border-gray-200 p-6 overflow-y-auto z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
          <Controls
            options={options}
            setOptions={setOptions}
            bottomText={bottomText}
            setBottomText={setBottomText}
            bottomTextColor={bottomTextColor}
            setBottomTextColor={setBottomTextColor}
            isDynamic={isDynamic}
            setIsDynamic={setIsDynamic}
          />
        </aside>

        {/* Main Preview Area */}
        <section className="flex-1 flex flex-col items-center justify-center p-8 bg-surface relative overflow-y-auto">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-50"></div>

          <div className="mb-8 text-center z-10 max-w-lg">
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Create your QR Code</h2>
            <p className="text-secondary text-lg">Customize every detail, add your logo, and download in high quality.</p>
          </div>

          <div className="mb-6 z-10">
            <QRCodeGenerator
              ref={qrRef}
              options={options}
              bottomText={bottomText}
              bottomTextColor={bottomTextColor}
            />
          </div>

          {shortUrl && (
            <div className="mb-6 z-10 bg-white p-4 rounded-lg border border-gray-200 shadow-sm max-w-md w-full">
              <div className="flex items-center gap-2 mb-2">
                <Link2 size={16} className="text-primary" />
                <span className="text-sm font-medium">Short URL Created</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shortUrl}
                  className="input flex-1 text-sm"
                />
                <button
                  onClick={copyToClipboard}
                  className="btn bg-primary text-white hover:bg-primary-hover px-4 py-2"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <p className="text-xs text-secondary mt-2">
                {isDynamic ? 'You can update the destination URL anytime without changing the QR code.' : 'This is a static QR code.'}
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-4 z-10 justify-center">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="btn btn-primary gap-2 shadow-lg shadow-primary/20 px-6 py-3 font-semibold"
            >
              <Save size={18} />
              {isSaving ? 'Saving...' : isDynamic ? 'Create Dynamic QR' : 'Save QR'}
            </button>
            <button onClick={() => handleDownload('png')} className="btn bg-white border border-gray-200 hover:border-primary hover:text-primary transition-colors text-foreground gap-2 shadow-sm font-semibold px-6 py-3">
              <Download size={18} /> PNG
            </button>
            <button onClick={() => handleDownload('jpeg')} className="btn bg-white border border-gray-200 hover:border-primary hover:text-primary transition-colors text-foreground gap-2 shadow-sm font-semibold px-6 py-3">
              <Download size={18} /> JPG
            </button>
            <button onClick={() => handleDownload('svg')} className="btn bg-white border border-gray-200 hover:border-primary hover:text-primary transition-colors text-foreground gap-2 shadow-sm font-semibold px-6 py-3">
              <Download size={18} /> SVG
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
