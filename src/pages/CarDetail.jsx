import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCarById, fetchReviews } from '../core/neonClient';
import { getCarSpecs } from '../data/carSpecsData';
import { startEngineSound, revEngine, idleEngine, stopEngineSound } from '../utils/engineAudio';
import VipBookingModal from '../components/detail/VipBookingModal';
import VipReviewModal from '../components/detail/VipReviewModal';

import { 
    ArrowLeft, ChevronLeft, ChevronRight, Check, Volume2, VolumeX, 
    RotateCw, Zap, Shield, Gauge, Disc, Award, Sparkles, DollarSign, Euro, Banknote,
    Star, ShieldCheck, Quote, PlusCircle
} from 'lucide-react';

export default function CarDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // View mode state
    const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | '360'
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [rotationAngle, setRotationAngle] = useState(0);
    const [autoRotate, setAutoRotate] = useState(false);

    // Tech Specs state
    const [activeTab, setActiveTab] = useState('performance'); // 'performance' | 'aero' | 'powertrain' | 'luxury' | 'reviews'

    // Reviews state
    const [carReviews, setCarReviews] = useState([]);
    const [loadingReviews, setLoadingReviews] = useState(false);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

    // Currency Switcher state
    const [currency, setCurrency] = useState('USD'); // 'USD' | 'EUR' | 'VND'

    // Engine Audio state
    const [engineSoundActive, setEngineSoundActive] = useState(false);
    const [isRevving, setIsRevving] = useState(false);

    // VIP Booking Modal state
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    // Auto rotate timer
    useEffect(() => {
        let interval = null;
        if (autoRotate && viewMode === '360') {
            interval = setInterval(() => {
                setRotationAngle((prev) => (prev + 3) % 360);
            }, 50);
        }
        return () => clearInterval(interval);
    }, [autoRotate, viewMode]);

    // Fetch Car details & Reviews
    const loadCarReviews = async (modelName) => {
        if (!modelName) return;
        setLoadingReviews(true);
        try {
            // Match key model substring (e.g. Jesko, Gemera, CC850)
            const cleanModel = modelName.split(' ')[0];
            const data = await fetchReviews(cleanModel);
            setCarReviews(data);
        } catch (err) {
            console.error('Lỗi nạp nhận xét mẫu xe:', err);
        } finally {
            setLoadingReviews(false);
        }
    };

    useEffect(() => {
        const loadCar = async () => {
            const data = await fetchCarById(id);
            setCar(data);
            setLoading(false);
            if (data && data.model) {
                loadCarReviews(data.model);
            }
        };
        loadCar();
    }, [id]);

    // Stop audio on unmount
    useEffect(() => {
        return () => {
            stopEngineSound();
        };
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="w-16 h-16 border-t-2 border-yellow-600 rounded-full animate-spin mb-4"></div>
                    <p className="tracking-widest uppercase text-xs text-yellow-500 font-semibold">Tải Dữ Liệu Megacar...</p>
                </div>
            </div>
        );
    }

    if (!car) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-white px-4">
                <h2 className="text-3xl uppercase tracking-wider mb-4 font-light">Không Tìm Thấy Mẫu Siêu Xe</h2>
                <button onClick={() => navigate('/')} className="text-yellow-600 hover:text-white transition-colors flex items-center gap-2">
                    <ArrowLeft size={20} /> Quay Về Trang Chủ
                </button>
            </div>
        );
    }

    // Get enriched specs
    const specs = getCarSpecs(car.model);

    // Gallery Image helpers
    const images = (car.image_urls && car.image_urls.length > 0) 
        ? car.image_urls 
        : ['https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200'];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // Currency Conversion Helper
    const formatPrice = (priceUSD) => {
        if (!priceUSD) return 'Báo giá theo yêu cầu VIP';
        const numUSD = typeof priceUSD === 'number' ? priceUSD : parseFloat(String(priceUSD).replace(/[^0-9.]/g, '')) || 3000000;
        
        if (currency === 'EUR') {
            return `€ ${(numUSD * 0.92).toLocaleString('de-DE', { maximumFractionDigits: 0 })}`;
        } else if (currency === 'VND') {
            return `₫ ${(numUSD * 25400).toLocaleString('vi-VN')} VND`;
        }
        return `$ ${numUSD.toLocaleString('en-US')}`;
    };

    // Engine Audio Handlers
    const toggleEngineSound = () => {
        if (engineSoundActive) {
            stopEngineSound();
            setEngineSoundActive(false);
            setIsRevving(false);
        } else {
            startEngineSound(specs.soundProfile?.idleFreq || 85);
            setEngineSoundActive(true);
        }
    };

    const handleRevStart = () => {
        if (!engineSoundActive) {
            startEngineSound(specs.soundProfile?.idleFreq || 85);
            setEngineSoundActive(true);
        }
        revEngine(specs.soundProfile?.revFreq || 440);
        setIsRevving(true);
    };

    const handleRevEnd = () => {
        idleEngine(specs.soundProfile?.idleFreq || 85);
        setIsRevving(false);
    };

    return (
        <div className="min-h-screen bg-[#070707] text-white selection:bg-yellow-600 selection:text-black">
            {/* Top Navigation Bar */}
            <div className="pt-24 px-4 md:px-12 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 mb-6">
                <button 
                    onClick={() => navigate('/')} 
                    className="group flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 hover:text-yellow-500 transition-colors"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Danh Mục Siêu Xe
                </button>

                {/* Currency Switcher */}
                <div className="flex items-center gap-1 bg-[#121212] border border-gray-800 rounded-full p-1 text-xs">
                    <button
                        onClick={() => setCurrency('USD')}
                        className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${currency === 'USD' ? 'bg-yellow-600 text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                    >
                        <DollarSign size={12} /> USD
                    </button>
                    <button
                        onClick={() => setCurrency('EUR')}
                        className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${currency === 'EUR' ? 'bg-yellow-600 text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                    >
                        <Euro size={12} /> EUR
                    </button>
                    <button
                        onClick={() => setCurrency('VND')}
                        className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${currency === 'VND' ? 'bg-yellow-600 text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                    >
                        <Banknote size={12} /> VND
                    </button>
                </div>
            </div>

            {/* Main Hypercar Showcase Stage */}
            <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16">
                
                {/* Left Column: Interactive Viewer / Studio Stage (7 Cols) */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                    {/* Main Stage Display Container */}
                    <div className="relative group rounded-2xl overflow-hidden bg-[#0d0d0d] border border-gray-800/80 aspect-[16/10] shadow-[0_0_50px_rgba(0,0,0,0.9)] flex items-center justify-center">
                        
                        {/* Aura Glow */}
                        <div className={`absolute inset-0 transition-opacity duration-700 bg-radial from-yellow-600/10 via-transparent to-transparent ${isRevving ? 'opacity-100 scale-110' : 'opacity-40'}`}></div>

                        {viewMode === 'gallery' ? (
                            <>
                                <img 
                                    src={images[currentImageIndex]} 
                                    alt={`${car.model} studio view ${currentImageIndex + 1}`} 
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                />
                                {images.length > 1 && (
                                    <>
                                        <button 
                                            onClick={prevImage}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-yellow-600 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md"
                                        >
                                            <ChevronLeft size={22} />
                                        </button>
                                        <button 
                                            onClick={nextImage}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-yellow-600 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md"
                                        >
                                            <ChevronRight size={22} />
                                        </button>
                                    </>
                                )}
                            </>
                        ) : (
                            /* 360 Interactive Simulation Mode */
                            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center select-none cursor-grab active:cursor-grabbing">
                                <div 
                                    className="w-full h-full flex items-center justify-center transition-transform duration-100"
                                    style={{ transform: `rotateY(${rotationAngle}deg)` }}
                                >
                                    <img 
                                        src={images[currentImageIndex]} 
                                        alt={`${car.model} 360 view`} 
                                        className="w-full h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]"
                                    />
                                </div>

                                {/* Rotation Indicator HUD */}
                                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border border-yellow-600/30 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-yellow-400 flex items-center gap-2">
                                    <RotateCw size={12} className={autoRotate ? 'animate-spin' : ''} />
                                    Góc quay: {Math.round(rotationAngle)}°
                                </div>
                            </div>
                        )}

                        {/* Top Right View Mode Toggle */}
                        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md border border-gray-800 rounded-full p-1 flex gap-1 z-10">
                            <button
                                onClick={() => setViewMode('gallery')}
                                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${viewMode === 'gallery' ? 'bg-yellow-600 text-black' : 'text-gray-400 hover:text-white'}`}
                            >
                                Studio Gallery
                            </button>
                            <button
                                onClick={() => setViewMode('360')}
                                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1 ${viewMode === '360' ? 'bg-yellow-600 text-black' : 'text-gray-400 hover:text-white'}`}
                            >
                                <RotateCw size={12} /> Xem 360°
                            </button>
                        </div>

                        {/* Bottom 360 Slider Control */}
                        {viewMode === '360' && (
                            <div className="absolute bottom-4 inset-x-6 bg-black/80 backdrop-blur-md border border-gray-800 rounded-xl p-3 flex items-center gap-4">
                                <span className="text-[10px] uppercase tracking-widest text-gray-400">Xoay 360°</span>
                                <input
                                    type="range"
                                    min="0"
                                    max="360"
                                    value={rotationAngle}
                                    onChange={(e) => setRotationAngle(Number(e.target.value))}
                                    className="w-full accent-yellow-600 cursor-pointer"
                                />
                                <button
                                    onClick={() => setAutoRotate(!autoRotate)}
                                    className={`px-3 py-1 rounded-lg text-[10px] uppercase tracking-widest font-semibold transition-colors ${autoRotate ? 'bg-yellow-600 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                                >
                                    {autoRotate ? 'Tạm Dừng' : 'Tự Động Xoay'}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Gallery Thumbnails Strip */}
                    {images.length > 1 && (
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setCurrentImageIndex(idx);
                                        setViewMode('gallery');
                                    }}
                                    className={`relative flex-shrink-0 w-24 aspect-[16/10] rounded-lg overflow-hidden border transition-all ${idx === currentImageIndex && viewMode === 'gallery' ? 'border-yellow-500 ring-2 ring-yellow-600/30' : 'border-gray-800 opacity-60 hover:opacity-100'}`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Column: Hypercar Model Specs & Key Actions (5 Cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                        {/* Title & Badge */}
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs uppercase tracking-widest text-yellow-500 font-semibold flex items-center gap-1">
                                <Sparkles size={14} /> Ultra Luxury Megacar
                            </span>
                            <span className={`px-3 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-widest border ${car.stock > 0 ? 'bg-green-500/10 text-green-400 border-green-500/30' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'}`}>
                                {car.stock > 0 ? `Sẵn Có ${car.stock} Chiếc` : 'Đã Đặt Chỗ / Bespoke'}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-light uppercase tracking-wider text-white mb-2">
                            {car.model}
                        </h1>

                        <div className="w-20 h-1 bg-gradient-to-r from-yellow-600 to-amber-400 mb-6"></div>

                        {/* Price Card */}
                        <div className="bg-[#121212] border border-yellow-600/20 rounded-xl p-4 mb-6 flex items-center justify-between">
                            <div>
                                <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-0.5">Giá Niêm Yết</span>
                                <span className="text-2xl md:text-3xl font-light text-yellow-500 font-mono tracking-tight">
                                    {formatPrice(car.price)}
                                </span>
                            </div>
                            <div className="text-right">
                                <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-0.5">Năm Sản Xuất</span>
                                <span className="text-sm font-semibold text-white">{car.year || '2026'}</span>
                            </div>
                        </div>

                        {/* Quick Spec Highlights Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-[#101010] border border-gray-800 rounded-xl p-3.5 flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-yellow-600/10 text-yellow-500">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <span className="block text-[10px] uppercase tracking-widest text-gray-500">Công Suất Maximal</span>
                                    <span className="text-sm font-semibold text-white">{specs.hp}</span>
                                </div>
                            </div>

                            <div className="bg-[#101010] border border-gray-800 rounded-xl p-3.5 flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-yellow-600/10 text-yellow-500">
                                    <Gauge size={20} />
                                </div>
                                <div>
                                    <span className="block text-[10px] uppercase tracking-widest text-gray-500">Tăng Tốc 0-100km/h</span>
                                    <span className="text-sm font-semibold text-white">{specs.acceleration}</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        {car.description && (
                            <div className="mb-6">
                                <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Giới Thiệu Tổng Quan</span>
                                <p className="text-sm text-gray-400 leading-relaxed font-light line-clamp-4">
                                    {car.description}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* V8 Sound & Action Buttons */}
                    <div className="space-y-3 pt-4 border-t border-gray-800">
                        {/* Interactive Rev Button */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={toggleEngineSound}
                                className={`p-4 rounded-xl border transition-all ${engineSoundActive ? 'bg-yellow-600 text-black border-yellow-500' : 'bg-[#141414] text-gray-400 border-gray-800 hover:text-white'}`}
                                title={engineSoundActive ? 'Tắt âm thanh V8' : 'Bật âm thanh V8'}
                            >
                                {engineSoundActive ? <Volume2 size={20} className="animate-pulse" /> : <VolumeX size={20} />}
                            </button>

                            <button
                                onMouseDown={handleRevStart}
                                onMouseUp={handleRevEnd}
                                onTouchStart={handleRevStart}
                                onTouchEnd={handleRevEnd}
                                className={`flex-1 py-4 px-6 rounded-xl border uppercase tracking-widest text-xs font-bold transition-all flex items-center justify-center gap-2 select-none ${isRevving ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white border-red-500 scale-98 shadow-[0_0_30px_rgba(239,68,68,0.5)]' : 'bg-[#141414] hover:bg-[#1f1f1f] text-yellow-500 border-yellow-600/30'}`}
                            >
                                <Zap size={16} className={isRevving ? 'animate-bounce' : ''} />
                                {isRevving ? '🔥 REV V8 ENGINE (RPM MAX!)' : '🔊 NHẤN GIỮ ĐỂ NỔ MÁY V8 SOUND'}
                            </button>
                        </div>

                        {/* VIP Booking CTA */}
                        <button
                            onClick={() => setIsBookingOpen(true)}
                            className="w-full bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-yellow-500 hover:to-amber-400 text-black font-bold py-4 rounded-xl uppercase tracking-widest text-sm transition-all shadow-[0_0_30px_rgba(202,138,4,0.25)] flex items-center justify-center gap-2"
                        >
                            <Sparkles size={18} /> Đặt Lịch Xem Xe VIP (Private Concierge)
                        </button>
                    </div>
                </div>
            </div>

            {/* 3D KINETIC TECH SPECS HUD SECTION */}
            <div className="bg-[#0b0b0b] border-t border-gray-800/80 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-12">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs uppercase tracking-widest text-yellow-500 font-semibold">Technical Architecture</span>
                        <h2 className="text-3xl md:text-4xl font-light uppercase tracking-wider text-white mt-1">
                            Bảng Thông Số Kỹ Thuật Kinetic 3D
                        </h2>
                        <div className="w-16 h-1 bg-yellow-600 mx-auto mt-3"></div>
                    </div>

                    {/* HUD Navigation Tabs */}
                    <div className="flex justify-center gap-2 md:gap-4 border-b border-gray-800 pb-4 mb-8 overflow-x-auto scrollbar-none">
                        <button
                            onClick={() => setActiveTab('performance')}
                            className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap ${activeTab === 'performance' ? 'bg-yellow-600 text-black shadow-lg shadow-yellow-600/20' : 'text-gray-400 hover:text-white bg-[#141414]'}`}
                        >
                            🚀 Hiệu Năng & Tốc Độ
                        </button>
                        <button
                            onClick={() => setActiveTab('aero')}
                            className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap ${activeTab === 'aero' ? 'bg-yellow-600 text-black shadow-lg shadow-yellow-600/20' : 'text-gray-400 hover:text-white bg-[#141414]'}`}
                        >
                            ⚡ Khí Đồng Học & Khung Gầm
                        </button>
                        <button
                            onClick={() => setActiveTab('powertrain')}
                            className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap ${activeTab === 'powertrain' ? 'bg-yellow-600 text-black shadow-lg shadow-yellow-600/20' : 'text-gray-400 hover:text-white bg-[#141414]'}`}
                        >
                            ⚙️ Động Cơ & Hộp Số LST
                        </button>
                        <button
                            onClick={() => setActiveTab('luxury')}
                            className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap ${activeTab === 'luxury' ? 'bg-yellow-600 text-black shadow-lg shadow-yellow-600/20' : 'text-gray-400 hover:text-white bg-[#141414]'}`}
                        >
                            💎 Cá Nhân Hóa & Độc Quyền
                        </button>
                        <button
                            onClick={() => setActiveTab('reviews')}
                            className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${activeTab === 'reviews' ? 'bg-yellow-600 text-black shadow-lg shadow-yellow-600/20' : 'text-yellow-500/90 hover:text-white bg-[#141414] border border-yellow-600/30'}`}
                        >
                            <Star size={14} fill={activeTab === 'reviews' ? '#000' : '#eab308'} /> 🏆 Cảm Nhận Chủ Xe VIP ({carReviews.length})
                        </button>
                    </div>

                    {/* Tab Content Panels */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeTab === 'performance' && (
                            <>
                                <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                        Công Suất & Tốc Độ Tối Đa
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400 uppercase">Horsepower (BHP)</span>
                                                <span className="text-white font-mono">{specs.hp}</span>
                                            </div>
                                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-yellow-600 to-amber-400 w-[95%]"></div>
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400 uppercase">Mô-men xoắn Maximal</span>
                                                <span className="text-white font-mono">{specs.torque}</span>
                                            </div>
                                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-yellow-600 to-amber-400 w-[90%]"></div>
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400 uppercase">Tốc Độ Tối Đa</span>
                                                <span className="text-white font-mono">{specs.topSpeed}</span>
                                            </div>
                                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-yellow-600 to-amber-400 w-[98%]"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                        Gia Tốc & Tỷ Lệ Công Suất
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-xs text-gray-400 uppercase">Gia tốc 0-100 km/h</span>
                                            <span className="text-base font-semibold text-yellow-400">{specs.acceleration}</span>
                                        </div>
                                        <div className="flex items-center justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-xs text-gray-400 uppercase">Trọng lượng bản thân</span>
                                            <span className="text-base font-semibold text-white">{specs.weight}</span>
                                        </div>
                                        <div className="flex items-center justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-xs text-gray-400 uppercase">Tỷ lệ Công suất / Trọng lượng</span>
                                            <span className="text-base font-semibold text-green-400">1 : 1 Magic Ratio</span>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'aero' && (
                            <>
                                <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                        Khí Đồng Học & Downforce
                                    </h3>
                                    <div className="space-y-4 text-xs text-gray-300">
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Lực Ép Xuống (Downforce)</span>
                                            <span className="font-semibold text-white">{specs.downforce}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Hệ Thống Khí Động Học Active</span>
                                            <span className="font-semibold text-right max-w-[240px] text-white">{specs.aerodynamics}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                        Khung Gầm Carbon Monocoque
                                    </h3>
                                    <div className="space-y-4 text-xs text-gray-300">
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Độ Cứng Xoắn (Torsional Rigidity)</span>
                                            <span className="font-semibold text-white">65,000 Nm/degree</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Cấu Trúc Monocoque</span>
                                            <span className="font-semibold text-right max-w-[240px] text-white">{specs.monocoque}</span>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'powertrain' && (
                            <>
                                <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                        Khối Động Cơ Koenigsegg V8
                                    </h3>
                                    <div className="space-y-4 text-xs text-gray-300">
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Loại Động Cơ</span>
                                            <span className="font-semibold text-white">{specs.engineType}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Hệ Thống Phanh Ceramic</span>
                                            <span className="font-semibold text-right max-w-[240px] text-white">{specs.brakes}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                        Hộp Số Đột Phá Light Speed (LST)
                                    </h3>
                                    <div className="space-y-4 text-xs text-gray-300">
                                        <div className="flex justify-between border-b border-gray-800/60 pb-3">
                                            <span className="text-gray-400 uppercase">Truyền Động</span>
                                            <span className="font-semibold text-white">{specs.transmission}</span>
                                        </div>
                                        <p className="text-gray-400 text-xs leading-relaxed font-light">
                                            Hộp số 9 cấp Light Speed Transmission (LST) độc quyền cho phép chuyển số tức thì từ bất kỳ cấp số nào sang cấp số khác mà không qua các cấp số trung gian.
                                        </p>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'luxury' && (
                            <div className="md:col-span-2 bg-[#111111] border border-gray-800 rounded-2xl p-6 space-y-4">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-yellow-500 border-b border-gray-800 pb-3">
                                    Trang Thiết Bị Cá Nhân Hóa & Độc Quyền
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {specs.bespokeFeatures.map((feat, idx) => (
                                        <div key={idx} className="flex items-center gap-3 bg-[#181818] p-3 rounded-xl border border-gray-800">
                                            <div className="p-2 rounded-lg bg-yellow-600/10 text-yellow-500">
                                                <Award size={16} />
                                            </div>
                                            <span className="text-xs font-semibold text-gray-200">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="md:col-span-2 space-y-6">
                                <div className="flex items-center justify-between bg-[#111111] border border-gray-800 rounded-2xl p-6">
                                    <div>
                                        <h3 className="text-base font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                                            Ghost Owner Feedbacks for <span className="text-yellow-400 font-mono">{car.model}</span>
                                        </h3>
                                        <p className="text-xs text-gray-400 font-light mt-1">
                                            Chứng ngôn đã xác thực số khung xe từ chính các chủ sở hữu siêu xe này.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setIsReviewModalOpen(true)}
                                        className="bg-yellow-600/20 border border-yellow-600/50 hover:bg-yellow-600 hover:text-black text-yellow-400 font-semibold text-xs uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                                    >
                                        <PlusCircle size={14} /> Gửi Nhận Xét Cho Xe Này
                                    </button>
                                </div>

                                {loadingReviews ? (
                                    <div className="py-12 text-center text-gray-500">
                                        Đang nạp nhận xét từ Neon Postgres...
                                    </div>
                                ) : carReviews.length === 0 ? (
                                    <div className="bg-[#111111] border border-gray-800/80 rounded-2xl p-8 text-center text-gray-400">
                                        Chưa có nhận xét VIP nào được lưu cho dòng xe này. Hãy là người đầu tiên đóng góp nhận xét!
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {carReviews.map((rev) => (
                                            <div key={rev.id} className="bg-[#111111] border border-gray-800/80 rounded-2xl p-6 relative flex flex-col justify-between">
                                                <Quote size={30} className="text-yellow-600/10 absolute top-4 right-4 pointer-events-none" />
                                                <div>
                                                    <div className="flex items-center justify-between mb-3">
                                                        <div className="flex gap-1 text-yellow-500">
                                                            {[...Array(rev.overall_rating || 5)].map((_, i) => (
                                                                <Star key={i} size={13} fill="#eab308" className="text-yellow-500" />
                                                            ))}
                                                        </div>
                                                        <span className="text-[10px] font-mono text-yellow-400 bg-yellow-600/10 border border-yellow-600/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                            <ShieldCheck size={10} className="text-green-400" />
                                                            {rev.chassis_number}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-300 text-xs italic font-light leading-relaxed mb-6">
                                                        "{rev.comment}"
                                                    </p>
                                                </div>
                                                <div className="pt-4 border-t border-gray-800/80 flex items-center gap-3">
                                                    <img src={rev.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'} alt={rev.owner_name} className="w-9 h-9 rounded-full object-cover border border-yellow-600/30" />
                                                    <div>
                                                        <h5 className="text-xs font-semibold text-white flex items-center gap-1">
                                                            {rev.owner_name} <ShieldCheck size={12} className="text-green-400" />
                                                        </h5>
                                                        <span className="text-[10px] text-gray-500">{rev.owner_title} • {rev.location}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* VIP Concierge Booking Modal */}
            <VipBookingModal
                car={car}
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
            />

            {/* VIP Review Modal */}
            <VipReviewModal
                isOpen={isReviewModalOpen}
                onClose={() => setIsReviewModalOpen(false)}
                defaultCarModel={car.model}
                onSuccess={() => loadCarReviews(car.model)}
            />
        </div>
    );
}
