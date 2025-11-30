'use client';

import React from 'react';
import { Options, DotType, CornerSquareType, CornerDotType } from 'qr-code-styling';
import { Palette, Layout, Type, QrCode, Zap } from 'lucide-react';

interface ControlsProps {
    options: Options;
    setOptions: React.Dispatch<React.SetStateAction<Options>>;
    bottomText: string;
    setBottomText: (text: string) => void;
    bottomTextColor: string;
    setBottomTextColor: (color: string) => void;
    isDynamic: boolean;
    setIsDynamic: (value: boolean) => void;
}

const dotTypes: DotType[] = ['dots', 'rounded', 'classy', 'classy-rounded', 'square', 'extra-rounded'];
const cornerSquareTypes: CornerSquareType[] = ['dot', 'square', 'extra-rounded'];
const cornerDotTypes: CornerDotType[] = ['dot', 'square'];

export default function Controls({
    options,
    setOptions,
    bottomText,
    setBottomText,
    bottomTextColor,
    setBottomTextColor,
    isDynamic,
    setIsDynamic
}: ControlsProps) {

    const handleChange = (key: keyof Options, value: any) => {
        setOptions(prev => ({ ...prev, [key]: value }));
    };

    const handleNestedChange = (parent: keyof Options, key: string, value: any) => {
        setOptions(prev => ({
            ...prev,
            [parent]: {
                ...(prev[parent] as object),
                [key]: value
            }
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setOptions(prev => ({
                    ...prev,
                    image: event.target?.result as string
                }));
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col gap-6 h-full overflow-y-auto pr-2 pb-20">

            {/* QR Type Toggle */}
            <div className="card bg-gradient-to-br from-primary/5 to-purple-500/5 border-primary/20">
                <div className="flex items-center gap-2 mb-4 text-lg font-bold">
                    <Zap size={20} className="text-primary" />
                    <h3>QR Type</h3>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsDynamic(false)}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${!isDynamic
                                ? 'bg-white shadow-md border-2 border-primary text-primary'
                                : 'bg-white/50 border border-gray-200 text-gray-600 hover:bg-white'
                            }`}
                    >
                        Static
                    </button>
                    <button
                        onClick={() => setIsDynamic(true)}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${isDynamic
                                ? 'bg-primary shadow-md text-white'
                                : 'bg-white/50 border border-gray-200 text-gray-600 hover:bg-white'
                            }`}
                    >
                        Dynamic
                    </button>
                </div>
                <p className="text-xs text-secondary mt-3">
                    {isDynamic
                        ? '✨ Dynamic QR codes can be updated after creation'
                        : '📌 Static QR codes point directly to your URL'}
                </p>
            </div>

            {/* Content Section */}
            <div className="card">
                <div className="flex items-center gap-2 mb-4 text-lg font-bold">
                    <Type size={20} className="text-primary" />
                    <h3>Content</h3>
                </div>
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="label">URL or Text</label>
                        <input
                            type="text"
                            className="input"
                            value={options.data}
                            onChange={(e) => handleChange('data', e.target.value)}
                            placeholder="https://example.com"
                        />
                    </div>
                    <div>
                        <label className="label">Text Below QR</label>
                        <input
                            type="text"
                            className="input"
                            value={bottomText}
                            onChange={(e) => setBottomText(e.target.value)}
                            placeholder="Scan Me"
                        />
                    </div>
                    <div>
                        <label className="label">Text Color</label>
                        <input
                            type="color"
                            className="w-full h-10 rounded cursor-pointer"
                            value={bottomTextColor}
                            onChange={(e) => setBottomTextColor(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Dots Options */}
            <div className="card">
                <div className="flex items-center gap-2 mb-4 text-lg font-bold">
                    <QrCode size={20} className="text-primary" />
                    <h3>Pattern (Dots)</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label className="label">Style</label>
                        <select
                            className="input"
                            value={options.dotsOptions?.type}
                            onChange={(e) => handleNestedChange('dotsOptions', 'type', e.target.value)}
                        >
                            {dotTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Color</label>
                        <input
                            type="color"
                            className="w-full h-10 rounded cursor-pointer"
                            value={options.dotsOptions?.color}
                            onChange={(e) => handleNestedChange('dotsOptions', 'color', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Corners Options */}
            <div className="card">
                <div className="flex items-center gap-2 mb-4 text-lg font-bold">
                    <Layout size={20} className="text-primary" />
                    <h3>Corners</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label className="label">Square Style</label>
                        <select
                            className="input"
                            value={options.cornersSquareOptions?.type}
                            onChange={(e) => handleNestedChange('cornersSquareOptions', 'type', e.target.value)}
                        >
                            {cornerSquareTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Square Color</label>
                        <input
                            type="color"
                            className="w-full h-10 rounded cursor-pointer"
                            value={options.cornersSquareOptions?.color}
                            onChange={(e) => handleNestedChange('cornersSquareOptions', 'color', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="label">Dot Style</label>
                        <select
                            className="input"
                            value={options.cornersDotOptions?.type}
                            onChange={(e) => handleNestedChange('cornersDotOptions', 'type', e.target.value)}
                        >
                            {cornerDotTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Dot Color</label>
                        <input
                            type="color"
                            className="w-full h-10 rounded cursor-pointer"
                            value={options.cornersDotOptions?.color}
                            onChange={(e) => handleNestedChange('cornersDotOptions', 'color', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Background & Image */}
            <div className="card">
                <div className="flex items-center gap-2 mb-4 text-lg font-bold">
                    <Palette size={20} className="text-primary" />
                    <h3>Background & Logo</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label className="label">Background Color</label>
                        <input
                            type="color"
                            className="w-full h-10 rounded cursor-pointer"
                            value={options.backgroundOptions?.color}
                            onChange={(e) => handleNestedChange('backgroundOptions', 'color', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="label">Logo Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            className="input"
                            onChange={handleFileChange}
                        />
                        {options.image && (
                            <button
                                className="text-sm text-red-500 mt-2 hover:underline"
                                onClick={() => handleChange('image', undefined)}
                            >
                                Remove Logo
                            </button>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
}
