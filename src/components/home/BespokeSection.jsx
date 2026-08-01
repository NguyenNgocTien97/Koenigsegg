import React, { useState } from 'react';
import { Palette, Sparkles, Check, Layers, Sliders, ArrowRight } from 'lucide-react';

const EXTERIOR_PAINTS = [
    { id: 'white', name: 'Apex White', hex: '#f8f9fa', img: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1000' },
    { id: 'carbon', name: 'Bare Carbon Clear', hex: '#1a1a1a', img: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1000' },
    { id: 'red', name: 'Swedish Candy Red', hex: '#991b1b', img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000' },
    { id: 'gold', name: 'Nordic Gold Metallic', hex: '#ca8a04', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000' }
];

const INTERIOR_TRIMS = [
    { id: 'alcantara-black', name: 'Desire Black Alcantara', desc: 'Khâu chỉ vàng thủ công' },
    { id: 'orange-leather', name: 'Swedish Orange Nappa Leather', desc: 'Da bò thuộc thảo mộc cao cấp' },
    { id: 'cream-white', name: 'Snow White Leather & Gold Stitch', desc: 'Da trắng tuyết với ốp Carbon trần' }
];

const WHEEL_OPTIONS = [
    { id: 'aircore', name: 'Aircore Carbon Fiber Wheels', weight: 'Chỉ 5.9 kg / bánh' },
    { id: 'telephone', name: 'CC850 Telephone Dial Forged Wheels', weight: 'Hợp kim nhôm hàng không' }
];

export default function BespokeSection() {
    const [selectedPaint, setSelectedPaint] = useState(EXTERIOR_PAINTS[0]);
    const [selectedInterior, setSelectedInterior] = useState(INTERIOR_TRIMS[0]);
    const [selectedWheel, setSelectedWheel] = useState(WHEEL_OPTIONS[0]);

    return (
        <section id="bespoke" className="py-24 bg-[#080808] border-t border-gray-900 relative overflow-hidden">
            {/* Ambient Gold Glow */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-600/10 border border-yellow-600/30 text-yellow-400 text-xs font-semibold uppercase tracking-widest mb-3">
                        <Sparkles size={14} className="animate-spin text-yellow-400" /> Individual Bespoke Program
                    </span>
                    <h2 className="text-3xl md:text-5xl font-light uppercase tracking-[0.2em] text-white gold-shimmer-title mb-4">
                        Cấu Hình Xe Độc Bản (Teaser)
                    </h2>
                    <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4 shadow-[0_0_12px_#ffd700]"></div>
                    <p className="text-gray-400 text-sm font-light leading-relaxed tracking-wide">
                        Tự do thiết kế chiếc siêu xe mang dấu ấn cá nhân cùng chương trình tùy biến Bespoke trực tiếp tại xưởng sản xuất Ängelholm.
                    </p>
                </div>

                {/* Configurator Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    {/* Left Panel: Interactive Options (5 Cols) */}
                    <div className="lg:col-span-5 bg-[#111111] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl reveal-on-scroll reveal-delay-100 hyper-card-hover">
                        
                        {/* 1. Exterior Color Selection */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold flex items-center gap-1.5">
                                    <Palette size={14} className="text-yellow-500" /> Màu Sơn Ngoại Thất
                                </span>
                                <span className="text-xs font-semibold text-yellow-400">{selectedPaint.name}</span>
                            </div>

                            <div className="flex gap-3">
                                {EXTERIOR_PAINTS.map((paint) => (
                                    <button
                                        key={paint.id}
                                        onClick={() => setSelectedPaint(paint)}
                                        className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${selectedPaint.id === paint.id ? 'border-yellow-500 scale-110 shadow-[0_0_15px_rgba(202,138,4,0.4)]' : 'border-gray-700 hover:border-gray-500'}`}
                                        style={{ backgroundColor: paint.hex }}
                                        title={paint.name}
                                    >
                                        {selectedPaint.id === paint.id && (
                                            <Check size={16} className={paint.id === 'white' ? 'text-black' : 'text-white'} />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 2. Interior Trim Selection */}
                        <div className="pt-4 border-t border-gray-800">
                            <span className="block text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3 flex items-center gap-1.5">
                                <Layers size={14} className="text-yellow-500" /> Gói Nội Thất Da & Alcantara
                            </span>
                            <div className="space-y-2">
                                {INTERIOR_TRIMS.map((trim) => (
                                    <button
                                        key={trim.id}
                                        onClick={() => setSelectedInterior(trim)}
                                        className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${selectedInterior.id === trim.id ? 'bg-yellow-600/10 border-yellow-500 text-white shadow-[0_0_12px_rgba(255,215,0,0.15)]' : 'bg-[#161616] border-gray-800 text-gray-400 hover:border-gray-700'}`}
                                    >
                                        <div className="text-xs font-semibold">{trim.name}</div>
                                        <div className="text-[10px] text-gray-500 mt-0.5">{trim.desc}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 3. Wheel Option */}
                        <div className="pt-4 border-t border-gray-800">
                            <span className="block text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3 flex items-center gap-1.5">
                                <Sliders size={14} className="text-yellow-500" /> Tùy Chọn Mâm Carbon Aircore
                            </span>
                            <div className="space-y-2">
                                {WHEEL_OPTIONS.map((wheel) => (
                                    <button
                                        key={wheel.id}
                                        onClick={() => setSelectedWheel(wheel)}
                                        className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${selectedWheel.id === wheel.id ? 'bg-yellow-600/10 border-yellow-500 text-white shadow-[0_0_12px_rgba(255,215,0,0.15)]' : 'bg-[#161616] border-gray-800 text-gray-400 hover:border-gray-700'}`}
                                    >
                                        <div className="text-xs font-semibold">{wheel.name}</div>
                                        <div className="text-[10px] text-yellow-500/80 mt-0.5">{wheel.weight}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Action CTA */}
                        <a
                            href="#vip-consultation"
                            className="block w-full text-center bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-500 hover:from-yellow-500 hover:to-amber-400 text-black font-bold py-3.5 rounded-xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-yellow-600/20"
                        >
                            GỬI CẤU HÌNH VỀ BAN GIÁM ĐỐC
                        </a>

                    </div>

                    {/* Right Panel: Live Visual Preview Stage (7 Cols) */}
                    <div className="lg:col-span-7 flex flex-col items-center reveal-on-scroll reveal-delay-200">
                        <div className="relative w-full aspect-[16/10] bg-[#0c0c0c] border border-gray-800/80 rounded-2xl overflow-hidden shadow-2xl group flex items-center justify-center hyper-card-hover">
                            
                            {/* Live Car Image */}
                            <img
                                src={selectedPaint.img}
                                alt={selectedPaint.name}
                                className="w-full h-full object-cover transition-all duration-700 filter brightness-95 group-hover:scale-105"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

                            {/* Configuration Summary Badge Overlay */}
                            <div className="absolute bottom-6 inset-x-6 bg-black/70 backdrop-blur-md border border-gray-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div>
                                    <span className="block text-[10px] text-gray-400 uppercase tracking-widest">Cấu hình Bespoke đang chọn:</span>
                                    <div className="font-semibold text-white mt-0.5">
                                        {selectedPaint.name} • {selectedInterior.name}
                                    </div>
                                </div>
                                <span className="text-[10px] text-yellow-400 bg-yellow-600/20 border border-yellow-500/30 px-3 py-1 rounded-full font-mono uppercase">
                                    {selectedWheel.name}
                                </span>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
