import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBooking, getCurrentUser } from '../core/neonClient';
import { 
    Crown, 
    Calendar, 
    Phone, 
    Mail, 
    MessageSquare, 
    Car, 
    MapPin, 
    Sparkles, 
    ShieldCheck, 
    Zap, 
    Gauge, 
    Activity, 
    QrCode, 
    CheckCircle2, 
    ArrowRight,
    RotateCcw
} from 'lucide-react';

// Megacar Fleet Data for Dynamic Telemetry & 4K Preview
const MEGACAR_MODELS = {
    'Jesko Absolut': {
        name: 'Jesko Absolut',
        subtitle: 'The Fastest Koenigsegg Ever Made',
        bhp: '1,600 BHP',
        accel: '530+ km/h',
        accelLabel: 'Top Speed',
        tech: 'Cd 0.278 Aero',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1600',
        quote: 'Designed to reach unprecedented speeds with minimal drag.'
    },
    'Jesko Attack': {
        name: 'Jesko Attack',
        subtitle: 'Track-Focused High Downforce Weapon',
        bhp: '1,600 BHP',
        accel: '1,400 kg',
        accelLabel: 'Downforce',
        tech: 'Triplex Suspension',
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1600',
        quote: 'Extreme cornering grip engineered for circuit dominance.'
    },
    'Gemera': {
        name: 'Gemera HV8',
        subtitle: "World's First 4-Seater Mega-GT (2,300 BHP)",
        bhp: '2,300 BHP',
        accel: '1.9s (0-100)',
        accelLabel: '0-100 km/h',
        tech: 'Dark Matter Motor',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600',
        quote: 'Unrivaled hypercar acceleration combined with 4-seater luxury.'
    },
    'CC850': {
        name: 'CC850 Manual',
        subtitle: '50th Anniversary Classic Gated Shifter',
        bhp: '1,385 BHP',
        accel: '1:1 Ratio',
        accelLabel: 'Power/Weight',
        tech: 'ESS 9-Speed Shifter',
        image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1600',
        quote: 'The ultimate homage to pure manual driving engagement.'
    },
    'Regera': {
        name: 'Regera Ghost',
        subtitle: 'Direct Drive Hybrid Megacar',
        bhp: '1,500 BHP',
        accel: '< 20s (0-400)',
        accelLabel: '0-400 km/h',
        tech: 'KDD Direct Drive',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1600',
        quote: 'Seamless acceleration without traditional gear shifts.'
    }
};

const SHOWROOM_LOCATIONS = [
    { id: 'angelholm', name: 'Nhà máy Ängelholm (Thụy Điển)', desc: 'Đường thử sân bay & Xưởng làm xe Bespoke' },
    { id: 'monaco', name: 'Monaco VIP Lounge', desc: 'Cảng Monte Carlo & Trải nghiệm Yatch Club' },
    { id: 'tokyo', name: 'Tokyo Showroom (Nhật Bản)', desc: 'Ginza Private Viewing Room' },
    { id: 'dubai', name: 'Dubai Lounge (UAE)', desc: 'DIFC Executive Concierge Center' },
    { id: 'apac', name: 'APAC Regional Concierge (Việt Nam & Đông Nam Á)', desc: 'Tư vấn cá nhân hóa tận nơi 1:1' }
];

export default function Booking() {
    const location = useLocation();
    const navigate = useNavigate();

    // Initial selected car model from state or default to Jesko Absolut
    const initialModel = location.state?.model || location.state?.carId || 'Jesko Absolut';
    const activeModelKey = MEGACAR_MODELS[initialModel] ? initialModel : 'Jesko Absolut';

    const [selectedModelKey, setSelectedModelKey] = useState(activeModelKey);
    const [selectedLocation, setSelectedLocation] = useState('angelholm');

    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        preferredDate: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [completedTicket, setCompletedTicket] = useState(null);

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (currentUser?.email) {
            setFormData(prev => ({ ...prev, email: currentUser.email }));
        }
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const activeCar = MEGACAR_MODELS[selectedModelKey] || MEGACAR_MODELS['Jesko Absolut'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setLoading(true);

        try {
            const chosenLoc = SHOWROOM_LOCATIONS.find(l => l.id === selectedLocation)?.name || 'Nhà máy Ängelholm (Thụy Điển)';
            
            await createBooking(
                formData.fullName, 
                formData.email, 
                formData.phoneNumber, 
                formData.preferredDate, 
                `[Địa điểm: ${chosenLoc}] ${formData.message}`, 
                activeCar.name
            );

            // Generate VIP Pass Ticket Data
            const ticket = {
                ticketId: `KSG-VIP-${Math.floor(1000 + Math.random() * 9000)}`,
                fullName: formData.fullName,
                email: formData.email,
                phone: formData.phoneNumber,
                modelName: activeCar.name,
                locationName: chosenLoc,
                preferredDate: formData.preferredDate || new Date().toLocaleDateString('vi-VN'),
                createdAt: new Date().toLocaleDateString('vi-VN')
            };

            setCompletedTicket(ticket);
        } catch (error) {
            setErrorMsg('Lỗi gửi yêu cầu đặt lịch. Vui lòng kiểm tra lại thông tin và thử lại.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetForm = () => {
        setCompletedTicket(null);
        setFormData({
            fullName: '',
            phoneNumber: '',
            email: '',
            preferredDate: '',
            message: ''
        });
    };

    return (
        <div className="min-h-screen bg-[#050507] text-white pt-24 pb-20 px-4 md:px-8 font-sans selection:bg-[#C5A059] selection:text-black relative overflow-hidden">
            
            {/* Ambient Gold Orbs */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

            {/* MAIN SPLIT-SCREEN CONTAINER */}
            <div className="max-w-6xl mx-auto bg-[#0B0B0E]/90 border border-white/10 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-xl relative z-10">
                
                {/* 1. LEFT PANE: DYNAMIC 4K MEGACAR PREVIEW & TELEMETRY (7 COLS) */}
                <div className="lg:col-span-7 relative min-h-[440px] lg:min-h-[680px] p-8 md:p-12 flex flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 group">
                    
                    {/* Dynamic 4K Background Image */}
                    <div className="absolute inset-0 bg-black">
                        <img 
                            key={activeCar.name}
                            src={activeCar.image} 
                            alt={activeCar.name} 
                            className="w-full h-full object-cover object-center opacity-65 group-hover:scale-105 transition-all duration-700 ease-out animate-in fade-in"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-[#0B0B0E]/40 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0E]/80 via-transparent to-[#0B0B0E]" />
                    </div>

                    {/* Top Branding */}
                    <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-black/60 border border-[#C5A059]/40 flex items-center justify-center shadow-lg shadow-[#C5A059]/20">
                                <Crown className="w-5 h-5 text-[#C5A059]" />
                            </div>
                            <div>
                                <span className="text-xs font-black tracking-[0.25em] text-[#C5A059] uppercase block">
                                    KOENIGSEGG
                                </span>
                                <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-light">
                                    SWEDISH HYPERCAR EXPERIENCE
                                </span>
                            </div>
                        </div>

                        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-emerald-500/30 text-emerald-400 text-[11px] font-medium backdrop-blur-md">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>OFFICIAL CONCIERGE</span>
                        </div>
                    </div>

                    {/* Middle Dynamic Info & Live Telemetry */}
                    <div className="relative z-10 my-auto py-8 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold backdrop-blur-md">
                            <Sparkles className="w-4 h-4 text-[#C5A059]" />
                            <span>LIVE HYPERCAR PREVIEW</span>
                        </div>

                        <div>
                            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                                {activeCar.name}
                            </h1>
                            <p className="text-sm md:text-base text-[#C5A059] font-medium mt-1">
                                {activeCar.subtitle}
                            </p>
                        </div>

                        {/* 3 DYNAMIC TELEMETRY CARDS */}
                        <div className="grid grid-cols-3 gap-3 pt-2">
                            <div className="p-3 rounded-2xl bg-black/60 border border-[#C5A059]/30 backdrop-blur-md">
                                <div className="flex items-center gap-1.5 text-[#C5A059] text-[10px] md:text-[11px] font-bold uppercase">
                                    <Zap className="w-3.5 h-3.5" />
                                    <span>POWER</span>
                                </div>
                                <div className="text-base md:text-xl font-black text-white mt-1">{activeCar.bhp}</div>
                            </div>

                            <div className="p-3 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md">
                                <div className="flex items-center gap-1.5 text-amber-300 text-[10px] md:text-[11px] font-bold uppercase">
                                    <Gauge className="w-3.5 h-3.5" />
                                    <span>{activeCar.accelLabel}</span>
                                </div>
                                <div className="text-base md:text-xl font-black text-white mt-1">{activeCar.accel}</div>
                            </div>

                            <div className="p-3 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md">
                                <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] md:text-[11px] font-bold uppercase">
                                    <Activity className="w-3.5 h-3.5" />
                                    <span>ENGINEERING</span>
                                </div>
                                <div className="text-xs md:text-sm font-bold text-white mt-1.5 truncate">{activeCar.tech}</div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Car Quote */}
                    <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                        <p className="italic font-light text-gray-300 max-w-md">
                            "{activeCar.quote}"
                        </p>
                        <span className="text-[#C5A059] font-semibold whitespace-nowrap ml-4">— Bespoke Atelier</span>
                    </div>
                </div>

                {/* 2. RIGHT PANE: GLASSMORPHIC BOOKING FORM OR VIP TICKET PASS (5 COLS) */}
                <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-center bg-[#0E0E12]/95 relative">
                    
                    {/* IF TICKET GENERATED: RENDER GOLDEN VIP PASS TICKET */}
                    {completedTicket ? (
                        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
                            <div className="text-center">
                                <div className="w-14 h-14 rounded-2xl bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center mx-auto mb-3 text-[#C5A059] shadow-lg shadow-[#C5A059]/20">
                                    <Crown className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-extrabold text-white tracking-tight">
                                    ĐÃ TẠO VÉ VIP PASS!
                                </h3>
                                <p className="text-xs text-gray-400 mt-1">
                                    Yêu cầu đặt lịch trải nghiệm đã được lưu an toàn vào Neon DB
                                </p>
                            </div>

                            {/* TICKET CONTAINER */}
                            <div className="p-6 bg-gradient-to-br from-[#121218] via-black to-[#14141E] border border-[#C5A059]/50 rounded-2xl shadow-2xl relative overflow-hidden space-y-4">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

                                <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-3">
                                    <span className="text-xs font-black tracking-widest text-[#C5A059] uppercase">
                                        KOENIGSEGG VIP PASS
                                    </span>
                                    <span className="text-xs font-mono font-bold text-amber-200">
                                        {completedTicket.ticketId}
                                    </span>
                                </div>

                                <div className="space-y-2.5 text-xs">
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Thượng khách VIP:</span>
                                        <span className="font-bold text-white">{completedTicket.fullName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Siêu xe trải nghiệm:</span>
                                        <span className="font-bold text-[#C5A059]">{completedTicket.modelName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Địa điểm Showroom:</span>
                                        <span className="font-medium text-gray-200 text-right max-w-[180px] truncate">{completedTicket.locationName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Ngày hẹn xem xe:</span>
                                        <span className="font-medium text-emerald-400">{completedTicket.preferredDate}</span>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                                    <div className="text-[10px] text-gray-400">
                                        <span>Trạng thái: </span>
                                        <span className="text-emerald-400 font-bold">Chờ Chuyên viên VIP Liên hệ</span>
                                    </div>
                                    <div className="p-1 bg-white rounded">
                                        <QrCode className="w-8 h-8 text-black" />
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleResetForm}
                                className="w-full py-3.5 bg-[#1A1A24] hover:bg-[#222230] border border-[#C5A059]/40 rounded-xl text-xs font-bold text-[#C5A059] transition flex items-center justify-center gap-2"
                            >
                                <RotateCcw className="w-4 h-4" />
                                <span>Đặt Thêm Lịch Mới</span>
                            </button>
                        </div>
                    ) : (
                        /* FORM CONTAINER */
                        <div>
                            <div className="mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase">
                                    BOOK A VIEWING
                                </h2>
                                <p className="text-xs text-gray-400 mt-1">
                                    Trải nghiệm trực tiếp di sản kỹ thuật siêu xe Koenigsegg
                                </p>
                            </div>

                            {errorMsg && (
                                <div className="mb-5 p-3 rounded-xl bg-red-950/80 border border-red-800 text-red-300 text-xs text-center font-medium">
                                    {errorMsg}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Megacar Selector Dropdown */}
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                        CHỌN DÒNG SIÊU XE (MEGACAR MODEL)
                                    </label>
                                    <div className="relative">
                                        <Car className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]" />
                                        <select
                                            value={selectedModelKey}
                                            onChange={(e) => setSelectedModelKey(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white outline-none transition"
                                        >
                                            {Object.keys(MEGACAR_MODELS).map(key => (
                                                <option key={key} value={key} className="bg-[#14141B] text-white">
                                                    {MEGACAR_MODELS[key].name} ({MEGACAR_MODELS[key].bhp})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Full Name */}
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                        HỌ VÀ TÊN THƯỢNG KHÁCH VIP
                                    </label>
                                    <input 
                                        type="text" 
                                        name="fullName" 
                                        value={formData.fullName} 
                                        onChange={handleChange} 
                                        placeholder="Lord Alexander Wright" 
                                        required 
                                        className="w-full px-4 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-gray-600 outline-none transition"
                                    />
                                </div>

                                {/* Phone & Email Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                            SỐ ĐIỆN THOẠI / ZALO
                                        </label>
                                        <input 
                                            type="tel" 
                                            name="phoneNumber" 
                                            value={formData.phoneNumber} 
                                            onChange={handleChange} 
                                            placeholder="+84 90 8888888" 
                                            required 
                                            className="w-full px-3.5 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-gray-600 outline-none transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                            EMAIL CÁ NHÂN
                                        </label>
                                        <input 
                                            type="email" 
                                            name="email" 
                                            value={formData.email} 
                                            onChange={handleChange} 
                                            placeholder="alexander@vip.org" 
                                            required 
                                            className="w-full px-3.5 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-gray-600 outline-none transition"
                                        />
                                    </div>
                                </div>

                                {/* Showroom Location Picker */}
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                        ĐỊA ĐIỂM TRẢI NGHIỆM (SHOWROOM / LOUNGE)
                                    </label>
                                    <div className="relative">
                                        <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]" />
                                        <select
                                            value={selectedLocation}
                                            onChange={(e) => setSelectedLocation(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white outline-none transition"
                                        >
                                            {SHOWROOM_LOCATIONS.map(loc => (
                                                <option key={loc.id} value={loc.id} className="bg-[#14141B] text-white">
                                                    {loc.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Preferred Date */}
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                        NGÀY HẸN XEM XE MONG MUỐN
                                    </label>
                                    <input 
                                        type="date" 
                                        name="preferredDate" 
                                        value={formData.preferredDate} 
                                        onChange={handleChange} 
                                        required 
                                        className="w-full px-4 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white outline-none transition"
                                    />
                                </div>

                                {/* Special Requests */}
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                                        YÊU CẦU ĐẶC BIỆT / GHI CHÚ
                                    </label>
                                    <textarea 
                                        name="message" 
                                        rows="2" 
                                        value={formData.message} 
                                        onChange={handleChange} 
                                        placeholder="Yêu cầu chạy thử đường sân bay, xem mẫu da Alcantara..." 
                                        className="w-full px-4 py-2.5 bg-[#14141B] border border-white/10 focus:border-[#C5A059] rounded-xl text-xs text-white placeholder-gray-600 outline-none transition resize-none"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="w-full py-3.5 bg-gradient-to-r from-[#C5A059] via-amber-200 to-[#C5A059] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl hover:shadow-xl hover:shadow-[#C5A059]/25 transition-all duration-300 disabled:opacity-50 mt-2 flex items-center justify-center gap-2 group"
                                >
                                    {loading ? (
                                        <span>XỬ LÝ YÊU CẦU...</span>
                                    ) : (
                                        <>
                                            <span>SUBMIT VIP VIEWING REQUEST</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}
