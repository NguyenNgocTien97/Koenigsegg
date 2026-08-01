import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchCars, createBooking } from '../core/neonClient';
import { getCarSpecs } from '../data/carSpecsData';
import { StarButton } from '../components/ui/star-button';
import LoadingScreen from '../components/ui/LoadingScreen';
import { useScrollReveal } from '../utils/useScrollReveal';
import EngineeringSection from '../components/home/EngineeringSection';
import MegacarsSection from '../components/home/MegacarsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ShowroomsSection from '../components/home/ShowroomsSection';
import { User, Mail, Phone, Car, MessageSquare, Sparkles, CheckCircle2, X, ShieldCheck, Lock, Zap, Gauge, Flame, Award, Globe, Copy, Check, MessageCircle, PhoneCall, Building2 } from 'lucide-react';

const BESPOKE_COLORWAYS = [
    { name: 'Bare Carbon', hex: '#18181b', border: 'border-neutral-700' },
    { name: 'Apex White', hex: '#f8fafc', border: 'border-slate-300' },
    { name: 'Tang Orange', hex: '#ea580c', border: 'border-orange-500' },
    { name: 'Imperial Blue', hex: '#1e3a8a', border: 'border-blue-700' },
    { name: 'Liquid Silver', hex: '#94a3b8', border: 'border-slate-400' }
];

export default function Home() {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showIntro, setShowIntro] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    // Activate Scroll-Reveal Intersection Observer
    useScrollReveal([loading, showIntro]);

    // VIP Lead Consultation Form State
    const [vipForm, setVipForm] = useState({
        fullName: '',
        email: '',
        phone: '',
        carModel: 'Jesko Absolut',
        colorway: 'Bare Carbon',
        contactMethod: 'whatsapp', // 'whatsapp' | 'concierge_call' | 'factory_tour'
        requireNda: true,
        message: ''
    });
    const [submittingVip, setSubmittingVip] = useState(false);
    const [showVipSuccessModal, setShowVipSuccessModal] = useState(false);
    const [vipTicket, setVipTicket] = useState(null);
    const [copiedTicket, setCopiedTicket] = useState(false);

    useEffect(() => {
        fetchCars().then(data => {
            setCars(data);
            setLoading(false);
        });
    }, []);

    // Smooth Scroll Listener for Section Navigation from other pages
    useEffect(() => {
        if (location.state?.scrollTo) {
            const targetId = location.state.scrollTo;
            const timer = setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 200);
            return () => clearTimeout(timer);
        }
    }, [location]);

    const playEngineSound = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(70, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 0.4);
            osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 1.2);
            
            gain.gain.setValueAtTime(0.01, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.3);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.start();
            osc.stop(ctx.currentTime + 1.4);
        } catch (e) {
            console.log('Audio Context unavailable', e);
        }
    };

    const handleVipSubmit = async (e) => {
        e.preventDefault();
        if (!vipForm.fullName || !vipForm.email || !vipForm.phone) {
            alert('Vui lòng điền đầy đủ Họ tên, Email và Số điện thoại.');
            return;
        }
        setSubmittingVip(true);
        try {
            const today = new Date().toISOString().split('T')[0];
            const randomId = Math.floor(1000 + Math.random() * 9000);
            const ticketCode = `K-VIP-${today.replace(/-/g, '')}-${randomId}`;

            const combinedMessage = `[Tư Vấn VIP Concierge Protocol] Dòng xe: ${vipForm.carModel} | Màu sơn: ${vipForm.colorway} | Kênh liên hệ: ${vipForm.contactMethod} | Yêu cầu NDA: ${vipForm.requireNda ? 'Có' : 'Không'}. Ghi chú: ${vipForm.message || 'Yêu cầu tư vấn riêng.'}`;

            await createBooking(
                vipForm.fullName,
                vipForm.email,
                vipForm.phone,
                today,
                combinedMessage,
                null
            );

            setVipTicket({
                code: ticketCode,
                name: vipForm.fullName,
                car: vipForm.carModel,
                colorway: vipForm.colorway,
                contactMethod: vipForm.contactMethod,
                requireNda: vipForm.requireNda,
                date: today
            });

            setShowVipSuccessModal(true);
            playEngineSound();

            setVipForm({
                fullName: '',
                email: '',
                phone: '',
                carModel: 'Jesko Absolut',
                colorway: 'Bare Carbon',
                contactMethod: 'whatsapp',
                requireNda: true,
                message: ''
            });
        } catch (err) {
            alert('Lỗi đăng ký tư vấn: ' + (err.message || 'Không thể kết nối DB'));
        } finally {
            setSubmittingVip(false);
        }
    };

    const handleCopyTicket = () => {
        if (vipTicket?.code) {
            navigator.clipboard.writeText(vipTicket.code);
            setCopiedTicket(true);
            setTimeout(() => setCopiedTicket(false), 2000);
        }
    };

    // Find active car specs & image for live preview
    const activeCarSpecs = getCarSpecs(vipForm.carModel);
    const activeCarObj = cars.find(c => c.model.toLowerCase().includes(vipForm.carModel.toLowerCase().split(' ')[0]));
    const activeCarImage = (activeCarObj && activeCarObj.image_urls && activeCarObj.image_urls.length > 0)
        ? activeCarObj.image_urls[0]
        : 'https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/514x550/azure/2023-01/Koenigsegg%20CC850%20-%201.jpg';

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hypercar Loading Screen Intro */}
            {showIntro && <LoadingScreen onComplete={() => setShowIntro(false)} />}

            {/* Hero Section */}
            <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="absolute inset-0 w-full h-full object-cover z-0 filter brightness-90"
                >
                    <source src="/Koe.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 z-10" />
                
                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
                    <div className="group inline-block cursor-pointer animate-hero-fade mb-4">
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-extralight tracking-[0.3em] uppercase leading-tight gold-shimmer-title drop-shadow-[0_4px_25px_rgba(255,215,0,0.25)]">
                            <span className="block">ULTIMATE</span>
                            <span className="block font-light text-3xl sm:text-5xl md:text-7xl mt-1 tracking-[0.35em]">PERFORMANCE</span>
                        </h1>
                        <div className="relative my-6 flex justify-center">
                            {/* Glowing Gold Laser Separator Line */}
                            <div className="w-24 group-hover:w-56 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent transition-all duration-700 ease-out shadow-[0_0_20px_rgba(255,215,0,0.9)]" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_12px_#ffd700] opacity-90 group-hover:scale-150 transition-all duration-500 ease-out" />
                        </div>
                    </div>
                    
                    <p className="text-gray-300 text-xs sm:text-sm md:text-base tracking-[0.25em] font-light max-w-2xl mx-auto uppercase mb-10 animate-hero-fade-delayed drop-shadow">
                        In-House Innovation & Extreme Automotive Engineering
                    </p>
                    
                    <a href="#megacars" className="inline-block animate-hero-fade-delayed">
                        <StarButton 
                            lightColor="#FFD700" 
                            className="px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em]"
                        >
                            Explore Fleet
                        </StarButton>
                    </a>
                </div>
            </div>

            {/* Megacars Listing Section - 3 Column Grid */}
            <section id="megacars" className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16 reveal-on-scroll">
                    <div className="inline-block group cursor-pointer">
                        <h2 className="text-3xl md:text-5xl font-light tracking-[0.2em] uppercase gold-shimmer-title transition-all duration-300 drop-shadow-[0_2px_15px_rgba(255,215,0,0.2)]">
                            Megacars Lineup
                        </h2>
                        <div className="relative mt-3 flex justify-center">
                            <div className="w-20 group-hover:w-48 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent transition-all duration-500 shadow-[0_0_15px_rgba(255,215,0,0.8)]" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_10px_#ffd700] opacity-80 group-hover:scale-150 transition-all duration-300" />
                        </div>
                    </div>
                </div>
                
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-8 h-8 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cars.map((car, index) => {
                            const firstImage = (car.image_urls && car.image_urls.length > 0) 
                                ? car.image_urls[0] 
                                : 'https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/514x550/azure/2023-01/Koenigsegg%20CC850%20-%201.jpg';
                                
                            return (
                                <div 
                                    key={car.id} 
                                    className={`group relative bg-neutral-950/90 border border-neutral-800/80 hover:border-yellow-500/50 rounded-2xl overflow-hidden flex flex-col transition-all duration-700 ease-out hyper-card-hover cursor-pointer backdrop-blur-md reveal-on-scroll reveal-delay-${(index % 3 + 1) * 100}`}
                                >
                                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-500/0 group-hover:via-yellow-400 to-transparent transition-all duration-700 z-20" />
                                    <div className="h-64 overflow-hidden relative">
                                        <img 
                                            src={firstImage} 
                                            alt={car.model} 
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-95 group-hover:brightness-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />
                                    </div>
                                    
                                    <div className="p-6 flex-1 flex flex-col justify-between relative z-10 -mt-6">
                                        <div>
                                            <h3 className="text-2xl font-light tracking-[0.2em] uppercase mb-4 text-white group-hover:text-yellow-300 transition-colors duration-300 drop-shadow">
                                                {car.model}
                                            </h3>
                                            
                                            <div className="flex flex-wrap gap-2 mb-4 text-xs font-mono">
                                                <span className="bg-neutral-900/90 border border-neutral-800 group-hover:border-yellow-500/30 px-3 py-1 rounded-lg text-neutral-300 group-hover:text-white transition-all duration-300">
                                                    📅 {car.year || 'N/A'}
                                                </span>
                                                <span className="bg-neutral-900/90 border border-neutral-800 group-hover:border-yellow-500/30 px-3 py-1 rounded-lg text-neutral-300 group-hover:text-white transition-all duration-300">
                                                    ⚙ {car.engine || 'N/A'}
                                                </span>
                                                <span className="bg-neutral-900/90 border border-yellow-500/30 group-hover:border-yellow-400 px-3 py-1 rounded-lg text-yellow-400 font-bold shadow-[0_0_10px_rgba(255,215,0,0.15)] transition-all duration-300">
                                                    {car.price ? `$ ${car.price}` : 'Ask'}
                                                </span>
                                            </div>
                                            
                                            <p className="text-neutral-400 text-sm font-light leading-relaxed mb-6 line-clamp-3 whitespace-pre-line group-hover:text-neutral-300 transition-colors duration-300">
                                                {car.description || `Exquisite performance and unparalleled craftsmanship. The ${car.model} stands as a testament to automotive perfection.`}
                                            </p>
                                        </div>
                                        
                                        <div className="pt-4 border-t border-neutral-900 group-hover:border-white/10 flex justify-between items-center mt-auto transition-colors duration-300">
                                            <span className={`text-xs font-semibold tracking-wider flex items-center gap-1.5 ${car.stock > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${car.stock > 0 ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                                                {car.stock > 0 ? `${car.stock} Available` : 'Out of Stock'}
                                            </span>
                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={() => navigate(`/megacars/${car.id}`)}
                                                    className="px-4 py-2 bg-neutral-900 hover:bg-yellow-500 text-neutral-300 hover:text-black font-semibold rounded-xl text-xs uppercase tracking-widest transition-all duration-300 border border-neutral-800 hover:border-yellow-400 shadow-md cursor-pointer"
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            <EngineeringSection />
            <TestimonialsSection />
            <ShowroomsSection />

            {/* VIP Lead Collection Section - Ultra-Luxury Concierge Protocol */}
            <section id="vip-consultation" className="py-24 px-6 max-w-7xl mx-auto my-16 reveal-on-scroll">
                <div className="relative bg-neutral-950/95 border border-yellow-500/40 rounded-3xl p-8 lg:p-14 shadow-[0_25px_80px_rgba(255,215,0,0.12)] backdrop-blur-3xl overflow-hidden group hyper-card-hover">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-3xl -z-10 group-hover:bg-yellow-500/20 transition-all duration-700" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-3xl -z-10" />

                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/40 text-yellow-400 text-xs font-semibold uppercase tracking-[0.25em] mb-4 shadow-[0_0_20px_rgba(255,215,0,0.15)]">
                            <Sparkles size={14} className="animate-spin text-yellow-400" /> VIP Private Concierge Protocol
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-light tracking-[0.2em] uppercase gold-shimmer-title mb-4">
                            Yêu Cầu Tư Vấn & Đặt Lịch VIP
                        </h2>
                        <p className="text-neutral-400 text-sm font-light leading-relaxed">
                            Trải nghiệm đặc quyền thiết lập cấu hình độc bản và làm việc trực tiếp với Ban Điều Hành Koenigsegg Automotive AB.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-5 bg-neutral-900/80 border border-white/10 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[11px] font-mono tracking-widest text-yellow-500 uppercase flex items-center gap-1.5">
                                    <Zap size={13} /> Live Model Spec Visualizer
                                </span>
                                <span className="text-[10px] font-mono bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full">
                                    {vipForm.carModel}
                                </span>
                            </div>

                            <div className="relative h-56 rounded-xl overflow-hidden border border-white/10 group/img mb-6">
                                <img 
                                    src={activeCarImage} 
                                    alt={vipForm.carModel} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110 filter brightness-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                                <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider text-white">
                                    {vipForm.carModel}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-xs">
                                <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                                    <span className="text-neutral-500 text-[10px] uppercase block mb-1 flex items-center gap-1">
                                        <Flame size={12} className="text-orange-400" /> Max Power
                                    </span>
                                    <span className="text-white font-bold text-sm">{activeCarSpecs.hp}</span>
                                </div>

                                <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                                    <span className="text-neutral-500 text-[10px] uppercase block mb-1 flex items-center gap-1">
                                        <Gauge size={12} className="text-yellow-400" /> Acceleration
                                    </span>
                                    <span className="text-white font-bold text-sm">{activeCarSpecs.acceleration}</span>
                                </div>

                                <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                                    <span className="text-neutral-500 text-[10px] uppercase block mb-1 flex items-center gap-1">
                                        <Zap size={12} className="text-emerald-400" /> Top Speed
                                    </span>
                                    <span className="text-yellow-400 font-bold text-sm">{activeCarSpecs.topSpeed}</span>
                                </div>

                                <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                                    <span className="text-neutral-500 text-[10px] uppercase block mb-1 flex items-center gap-1">
                                        <Award size={12} className="text-blue-400" /> Engine
                                    </span>
                                    <span className="text-neutral-300 font-medium text-[11px] truncate block">{activeCarSpecs.engineType}</span>
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-medium">
                                    Tông Màu Sơn Bespoke Atelier
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {BESPOKE_COLORWAYS.map((c) => (
                                        <button
                                            key={c.name}
                                            type="button"
                                            onClick={() => setVipForm({ ...vipForm, colorway: c.name })}
                                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                                                vipForm.colorway === c.name 
                                                    ? 'bg-white/10 text-white border-yellow-500 shadow-[0_0_12px_rgba(255,215,0,0.3)]' 
                                                    : 'bg-black/40 text-neutral-400 border-neutral-800 hover:border-neutral-600'
                                            }`}
                                        >
                                            <span 
                                                className="w-3 h-3 rounded-full border border-white/20" 
                                                style={{ backgroundColor: c.hex }} 
                                            />
                                            <span className="text-[11px]">{c.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-3.5 flex items-center gap-3 text-xs text-neutral-300">
                                <ShieldCheck size={20} className="text-yellow-500 flex-shrink-0" />
                                <div>
                                    <p className="font-semibold text-yellow-400 uppercase text-[11px] tracking-wider">End-to-End Encryption Protocol</p>
                                    <p className="text-neutral-400 text-[11px]">Thông tin được mã hóa và chuyển thẳng tới Văn Phòng CEO Koenigsegg.</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <form onSubmit={handleVipSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-medium">Họ & Tên Khách Hàng VIP *</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                                            <input 
                                                type="text" 
                                                required
                                                placeholder="VD: Christian von Koenigsegg"
                                                value={vipForm.fullName}
                                                onChange={(e) => setVipForm({ ...vipForm, fullName: e.target.value })}
                                                className="w-full bg-neutral-900/90 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500/80 focus:ring-1 focus:ring-yellow-500/50 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-medium">Số Điện Thoại VIP *</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                                            <input 
                                                type="tel" 
                                                required
                                                placeholder="VD: +84 90 123 4567"
                                                value={vipForm.phone}
                                                onChange={(e) => setVipForm({ ...vipForm, phone: e.target.value })}
                                                className="w-full bg-neutral-900/90 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500/80 focus:ring-1 focus:ring-yellow-500/50 transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-medium">Địa Chỉ Email VIP *</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                                            <input 
                                                type="email" 
                                                required
                                                placeholder="vip.client@supercars.com"
                                                value={vipForm.email}
                                                onChange={(e) => setVipForm({ ...vipForm, email: e.target.value })}
                                                className="w-full bg-neutral-900/90 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500/80 focus:ring-1 focus:ring-yellow-500/50 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-medium">Dòng Xe Quan Tâm *</label>
                                        <div className="relative">
                                            <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                                            <select 
                                                value={vipForm.carModel}
                                                onChange={(e) => setVipForm({ ...vipForm, carModel: e.target.value })}
                                                className="w-full bg-neutral-900/90 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white focus:outline-none focus:border-yellow-500/80 focus:ring-1 focus:ring-yellow-500/50 transition-all cursor-pointer appearance-none"
                                            >
                                                <option value="Jesko Absolut">Jesko Absolut (Top Speed - 530+ km/h)</option>
                                                <option value="Jesko Attack">Jesko Attack (Track-Focused 1400kg Downforce)</option>
                                                <option value="Gemera HV8">Gemera HV8 (2,300 HP Mega-GT V8)</option>
                                                <option value="Gemera TFG">Gemera TFG (3-Cylinder Twin-Turbo Hybrid)</option>
                                                <option value="Regera">Regera (Direct Drive 1500+ BHP)</option>
                                                <option value="CC850">CC850 (Manual/Auto ESS 50th Anniversary)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-medium">Phương Thức Liên Hệ Ưu Tiên</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setVipForm({ ...vipForm, contactMethod: 'whatsapp' })}
                                            className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                                                vipForm.contactMethod === 'whatsapp'
                                                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                                                    : 'bg-neutral-900/90 border-white/10 text-neutral-400 hover:border-neutral-700'
                                            }`}
                                        >
                                            <MessageCircle size={18} />
                                            <span className="text-xs font-semibold uppercase tracking-wider">WhatsApp / Telegram</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setVipForm({ ...vipForm, contactMethod: 'concierge_call' })}
                                            className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                                                vipForm.contactMethod === 'concierge_call'
                                                    ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.2)]'
                                                    : 'bg-neutral-900/90 border-white/10 text-neutral-400 hover:border-neutral-700'
                                            }`}
                                        >
                                            <PhoneCall size={18} />
                                            <span className="text-xs font-semibold uppercase tracking-wider">Cuộc Gọi Concierge</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setVipForm({ ...vipForm, contactMethod: 'factory_tour' })}
                                            className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                                                vipForm.contactMethod === 'factory_tour'
                                                    ? 'bg-blue-500/10 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                                                    : 'bg-neutral-900/90 border-white/10 text-neutral-400 hover:border-neutral-700'
                                            }`}
                                        >
                                            <Building2 size={18} />
                                            <span className="text-xs font-semibold uppercase tracking-wider">Lịch Hẹn Nhà Máy</span>
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-medium">Yêu Cầu Tùy Biến Đặc Biệt / Gói Nội Thất</label>
                                    <div className="relative">
                                        <MessageSquare className="absolute left-4 top-4 text-neutral-500" size={18} />
                                        <textarea 
                                            rows="3"
                                            placeholder="VD: Yêu cầu tùy chọn da Alcantara cam, ốp Carbon trần (Bare Carbon), logo thêu chữ nổi cá nhân hóa..."
                                            value={vipForm.message}
                                            onChange={(e) => setVipForm({ ...vipForm, message: e.target.value })}
                                            className="w-full bg-neutral-900/90 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-500/80 focus:ring-1 focus:ring-yellow-500/50 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 bg-neutral-900/60 border border-white/10 rounded-xl p-3.5 cursor-pointer" onClick={() => setVipForm({ ...vipForm, requireNda: !vipForm.requireNda })}>
                                    <input 
                                        type="checkbox"
                                        checked={vipForm.requireNda}
                                        onChange={() => {}}
                                        className="w-4 h-4 rounded border-neutral-700 bg-black text-yellow-500 focus:ring-yellow-500/50 cursor-pointer"
                                    />
                                    <div className="text-xs text-neutral-300">
                                        <span className="font-semibold text-yellow-400 uppercase tracking-wider">🔒 Thỏa Thuận Bảo Mật Thông Tin (Private NDA)</span>
                                        <p className="text-neutral-400 text-[11px]">Yêu cầu gửi Hợp Đồng NDA riêng trước buổi trao đổi thiết lập cấu hình.</p>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <StarButton 
                                        type="submit"
                                        disabled={submittingVip}
                                        lightColor="#FFD700" 
                                        className="w-full py-4 text-xs font-bold uppercase tracking-[0.25em]"
                                    >
                                        {submittingVip ? 'Đang xác thực dữ liệu VIP...' : 'GỬI YÊU CẦU TƯ VẤN VIP'}
                                    </StarButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {showVipSuccessModal && vipTicket && (
                    <div className="fixed inset-0 bg-black/85 backdrop-blur-xl z-50 flex items-center justify-center p-4 animate-fade-in">
                        <div className="bg-neutral-950 border border-yellow-500/60 rounded-3xl max-w-lg w-full p-8 text-center shadow-[0_0_80px_rgba(255,215,0,0.25)] relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
                            
                            <button 
                                onClick={() => setShowVipSuccessModal(false)}
                                className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors cursor-pointer"
                            >
                                <X size={20} />
                            </button>

                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-600/30 border border-yellow-500/60 flex items-center justify-center text-yellow-400 mx-auto mb-5 shadow-inner">
                                <CheckCircle2 size={36} />
                            </div>

                            <span className="text-[10px] font-mono tracking-[0.3em] uppercase bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 px-3 py-1 rounded-full inline-block mb-3">
                                Official Koenigsegg VIP Pass
                            </span>

                            <h3 className="text-2xl font-light tracking-wider text-white uppercase gold-shimmer-title mb-1">
                                Ghi Nhận Thành Công
                            </h3>
                            <p className="text-neutral-400 text-xs font-light mb-6">
                                Hồ sơ của quý khách đã được chuyển trực tiếp tới Ban Điều Hành Koenigsegg Automotive AB.
                            </p>

                            <div className="bg-neutral-900/90 border border-yellow-500/30 rounded-2xl p-5 mb-6 text-left relative overflow-hidden font-mono shadow-inner">
                                <div className="flex justify-between items-start border-b border-white/10 pb-3 mb-3">
                                    <div>
                                        <p className="text-[10px] text-neutral-500 uppercase tracking-widest">VIP Pass Code</p>
                                        <p className="text-yellow-400 font-bold text-sm tracking-wider flex items-center gap-2">
                                            {vipTicket.code}
                                            <button onClick={handleCopyTicket} className="text-neutral-400 hover:text-white transition-colors" title="Copy Ticket ID">
                                                {copiedTicket ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                                            </button>
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Date</p>
                                        <p className="text-neutral-300 text-xs">{vipTicket.date}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                                    <div>
                                        <p className="text-[10px] text-neutral-500 uppercase">Khách Hàng</p>
                                        <p className="text-white font-semibold truncate">{vipTicket.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-neutral-500 uppercase">Dòng Xe</p>
                                        <p className="text-yellow-400 font-semibold">{vipTicket.car}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-neutral-500 uppercase">Tông Màu Sơn</p>
                                        <p className="text-neutral-300">{vipTicket.colorway}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-neutral-500 uppercase">Bảo Mật NDA</p>
                                        <p className="text-emerald-400 font-semibold">{vipTicket.requireNda ? '✓ Đã kích hoạt' : 'Không'}</p>
                                    </div>
                                </div>

                                <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[10px] text-neutral-500">
                                    <span>Ängelholm, Sweden</span>
                                    <span className="font-serif italic text-yellow-500/80">Christian von Koenigsegg</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => setShowVipSuccessModal(false)}
                                className="w-full py-3.5 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-500 text-black font-bold uppercase tracking-[0.2em] text-xs rounded-xl hover:from-yellow-300 hover:to-amber-400 transition-all cursor-pointer shadow-lg shadow-yellow-500/20"
                            >
                                XÁC NHẬN & ĐÓNG
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
