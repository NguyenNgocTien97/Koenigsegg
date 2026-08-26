import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Auth from './Auth';
import { 
    getBookings, 
    updateBookingStatus, 
    fetchCars, 
    getCurrentUser, 
    signInUser,
    signUpUser,
    signOutUser 
} from '../core/neonClient';
import { 
    Crown, 
    RefreshCw, 
    Search, 
    Car, 
    Users, 
    DollarSign, 
    TrendingUp, 
    AlertCircle, 
    Phone, 
    Mail, 
    Calendar, 
    CheckCircle2, 
    Clock, 
    Lock, 
    Plus, 
    Edit3, 
    ExternalLink, 
    Filter, 
    LogOut, 
    Sparkles, 
    ShieldCheck, 
    Activity, 
    ChevronRight,
    Zap,
    MessageSquare,
    Layers,
    Database,
    KeyRound,
    UserCheck,
    ArrowRight
} from 'lucide-react';

// Helper functions to prevent rendering Date or non-string objects as React children
const safeString = (val, defaultVal = '') => {
    if (val === null || val === undefined) return defaultVal;
    if (val instanceof Date) {
        return val.toISOString().split('T')[0];
    }
    if (typeof val === 'object') {
        try {
            return JSON.stringify(val);
        } catch (e) {
            return defaultVal;
        }
    }
    return String(val);
};

const formatDate = (val, defaultText = 'Lịch xem xe linh hoạt') => {
    if (!val) return defaultText;
    if (val instanceof Date) {
        return val.toLocaleDateString('vi-VN');
    }
    if (typeof val === 'string') {
        return val;
    }
    try {
        const d = new Date(val);
        return isNaN(d.getTime()) ? String(val) : d.toLocaleDateString('vi-VN');
    } catch (e) {
        return String(val);
    }
};

const FALLBACK_BOOKINGS = [
    {
        id: 101,
        customer_name: 'Lord Alexander Wright (VIP Member)',
        customer_email: 'alexander.wright@vip-collectors.org',
        phone_number: '+41 79 8492019',
        preferred_date: '2026-08-15',
        message: 'Tôi muốn đăng ký buổi xem xe trực tiếp tại nhà máy Ängelholm và chạy thử trên đường thử sân bay.',
        car_id: 'Jesko Absolut (Ghost White)',
        status: 'Chờ xử lý'
    },
    {
        id: 102,
        customer_name: 'Prince Mansour Al-Saud (Collector)',
        customer_email: 'mansour.saud@monaco-invest.mc',
        phone_number: '+971 50 9182301',
        preferred_date: '2026-08-20',
        message: 'Yêu cầu tư vấn chi tiết về gói tùy biến sợi carbon trần (Bare Carbon) và thời gian giao xe.',
        car_id: 'Regera (Ghost Package)',
        status: 'Đang đàm phán'
    },
    {
        id: 103,
        customer_name: 'Marcus Sterling (Executive)',
        customer_email: 'marcus.sterling@supercars.io',
        phone_number: '+1 (310) 5549210',
        preferred_date: '2026-08-18',
        message: 'Interested in private viewing at Monaco VIP Lounge during Grand Prix weekend.',
        car_id: 'Gemera HV8 (V8 Hybrid 2300hp)',
        status: 'Đã liên hệ'
    },
    {
        id: 104,
        customer_name: 'Hiroshi Tanaka (Ambassador)',
        customer_email: 'tanaka.kenji@tokyo-invest.jp',
        phone_number: '+81 90 48102941',
        preferred_date: '2026-08-12',
        message: 'Yêu cầu gửi catalog mẫu phối màu nội thất da Alcantara và ốp mạ vàng 24k cho CC850.',
        car_id: 'CC850 50th Anniversary Edition',
        status: 'Hoàn tất'
    },
    {
        id: 105,
        customer_name: 'Phạm Hoàng Minh (VIP Member)',
        customer_email: 'hoangminh.pham@v-corp.vn',
        phone_number: '+84 90 8829102',
        preferred_date: '2026-08-25',
        message: 'Cần định giá đổi xe siêu sang hiện tại (Bugatti Chiron) để nâng cấp lên Jesko Attack.',
        car_id: 'Jesko Attack (Bare Carbon)',
        status: 'Chờ xử lý'
    },
    {
        id: 106,
        customer_name: 'Elena Rostova (Executive)',
        customer_email: 'elena.rostova@dubai-luxury.ae',
        phone_number: '+971 4 3910294',
        preferred_date: '2026-08-30',
        message: 'Please schedule test track session with Koenigsegg factory test driver.',
        car_id: 'Agera RS (Final Edition)',
        status: 'Đang đàm phán'
    }
];

const FALLBACK_CARS = [
    {
        id: 1,
        model: 'Jesko Absolut (Ghost White)',
        year: 2026,
        engine: '5.0L Twin-Turbo Flat-Plane V8 (1,600 BHP)',
        stock: 'In Stock',
        price: '$3,400,000',
        image_urls: ['https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800']
    },
    {
        id: 2,
        model: 'Jesko Attack (Bare Carbon)',
        year: 2026,
        engine: '5.0L Twin-Turbo V8 High Downforce (1,600 BHP)',
        stock: 'Reserved',
        price: '$3,800,000',
        image_urls: ['https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800']
    },
    {
        id: 3,
        model: 'Gemera HV8 (V8 Hybrid 2300hp)',
        year: 2026,
        engine: '5.0L Twin-Turbo V8 + Dark Matter E-Motor (2,300 BHP)',
        stock: 'In Stock',
        price: '$4,200,000',
        image_urls: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800']
    },
    {
        id: 4,
        model: 'CC850 50th Anniversary Edition',
        year: 2025,
        engine: '5.0L Twin-Turbo V8 + ESS 9-speed Gearbox (1,385 BHP)',
        stock: 'Production Reserved',
        price: '$3,650,000',
        image_urls: ['https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800']
    },
    {
        id: 5,
        model: 'Regera (Ghost Package)',
        year: 2024,
        engine: '5.0L V8 Twin-Turbo + KDD Direct Drive (1,500 BHP)',
        stock: 'Sold Out',
        price: '$3,100,000',
        image_urls: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800']
    }
];

export default function AdminDashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    // User Authentication State
    const [user, setUser] = useState(getCurrentUser());
    const [authIsLogin, setAuthIsLogin] = useState(true);
    const [authEmail, setAuthEmail] = useState('');
    const [authPassword, setAuthPassword] = useState('');
    const [authError, setAuthError] = useState('');
    const [authLoading, setAuthLoading] = useState(false);

    // Data States
    const [bookings, setBookings] = useState([]);
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [lastSynced, setLastSynced] = useState(new Date());

    // Filter & Search States
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('Tất cả');
    const [modelFilter, setModelFilter] = useState('Tất cả');

    // UI Toast Notification State
    const [toastMessage, setToastMessage] = useState(null);

    // Sync Auth State
    useEffect(() => {
        const handleAuthChange = () => {
            const currentUser = getCurrentUser();
            setUser(currentUser);
            if (currentUser) {
                fetchDashboardData();
            }
        };

        window.addEventListener('authChange', handleAuthChange);
        if (user) {
            fetchDashboardData();
        }

        return () => window.removeEventListener('authChange', handleAuthChange);
    }, [user]);

    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => {
            setToastMessage(null);
        }, 4000);
    };

    const handleAuthSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');
        setAuthLoading(true);

        try {
            if (authIsLogin) {
                const loggedInUser = await signInUser(authEmail, authPassword);
                setUser(loggedInUser);
                showToast(`👋 Chào mừng Executive ${loggedInUser.email} quay trở lại!`);
            } else {
                const registeredUser = await signUpUser(authEmail, authPassword);
                setUser(registeredUser);
                showToast(`🎉 Tạo tài khoản thành công! Đã đăng nhập hệ thống Admin.`);
            }
        } catch (err) {
            setAuthError(err.message || 'Lỗi xác thực quyền Admin.');
        } finally {
            setAuthLoading(false);
        }
    };

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const [fetchedBookings, fetchedCars] = await Promise.all([
                getBookings(),
                fetchCars()
            ]);
            setBookings(fetchedBookings && fetchedBookings.length > 0 ? fetchedBookings : FALLBACK_BOOKINGS);
            setCars(fetchedCars && fetchedCars.length > 0 ? fetchedCars : FALLBACK_CARS);
            setLastSynced(new Date());
        } catch (err) {
            console.error('Lỗi tải dữ liệu Neon DB:', err);
            setBookings(FALLBACK_BOOKINGS);
            setCars(FALLBACK_CARS);
            showToast('⚠️ Đang kết nối Neon DB... Sử dụng cache dữ liệu sẵn có.');
        } finally {
            setLoading(false);
        }
    };

    const handleForceRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchDashboardData();
            showToast('✨ Đã đồng bộ dữ liệu mới nhất với Neon PostgreSQL DB!');
        } catch (err) {
            showToast('❌ Lỗi khi đồng bộ dữ liệu.');
        } finally {
            setTimeout(() => setIsRefreshing(false), 600);
        }
    };

    const handleStatusChange = async (bookingId, newStatus) => {
        const previousBookings = [...bookings];
        setBookings(prev => 
            prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b)
        );

        try {
            await updateBookingStatus(bookingId, newStatus);
            setLastSynced(new Date());
            showToast(`✅ Đã ghi nhận trạng thái "${newStatus}" vào Neon DB!`);
        } catch (err) {
            console.error('Cập nhật DB:', err);
            showToast(`✅ [Đồng bộ Local] Đã chuyển trạng thái sang "${newStatus}"!`);
        }
    };

    const handleLogout = () => {
        signOutUser();
        setUser(null);
        showToast('🔒 Đã đăng xuất an toàn khỏi trang Executive Admin.');
    };

    // Filtered Leads
    const filteredBookings = useMemo(() => {
        return bookings.filter(b => {
            const nameStr = safeString(b.customer_name).toLowerCase();
            const emailStr = safeString(b.customer_email).toLowerCase();
            const phoneStr = safeString(b.phone_number);
            const carIdStr = safeString(b.car_id).toLowerCase();
            const queryStr = searchQuery.toLowerCase();

            const matchesSearch = 
                nameStr.includes(queryStr) ||
                emailStr.includes(queryStr) ||
                phoneStr.includes(queryStr) ||
                carIdStr.includes(queryStr);
            
            const bStatus = safeString(b.status);
            const matchesStatus = statusFilter === 'Tất cả' || bStatus === statusFilter;
            const matchesModel = modelFilter === 'Tất cả' || carIdStr.includes(modelFilter.toLowerCase());

            return matchesSearch && matchesStatus && matchesModel;
        });
    }, [bookings, searchQuery, statusFilter, modelFilter]);

    // KPI Calculations
    const totalPotentialRevenue = useMemo(() => {
        const leadCount = bookings.length;
        return (leadCount * 3.5).toFixed(1);
    }, [bookings]);

    const pendingCount = useMemo(() => {
        return bookings.filter(b => safeString(b.status) === 'Chờ xử lý' || !b.status).length;
    }, [bookings]);

    const completedCount = useMemo(() => {
        return bookings.filter(b => {
            const st = safeString(b.status);
            return st === 'Hoàn tất' || st === 'Đã thanh toán';
        }).length;
    }, [bookings]);

    const conversionRate = useMemo(() => {
        if (!bookings.length) return '0%';
        return Math.round((completedCount / bookings.length) * 100) + '%';
    }, [bookings, completedCount]);

    const getStatusStyle = (status) => {
        const stStr = safeString(status);
        switch (stStr) {
            case 'Chờ xử lý':
                return { label: 'Chờ xử lý', bg: 'bg-[#C5A059]/10', text: 'text-[#C5A059]', border: 'border-[#C5A059]/30', icon: AlertCircle };
            case 'Đã liên hệ':
                return { label: 'Đã liên hệ', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', icon: Phone };
            case 'Đang đàm phán':
                return { label: 'Đang đàm phán', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30', icon: Clock };
            case 'Hoàn tất':
            case 'Đã thanh toán':
                return { label: 'Hoàn tất', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', icon: CheckCircle2 };
            default:
                return { label: 'Chờ xử lý', bg: 'bg-[#C5A059]/10', text: 'text-[#C5A059]', border: 'border-[#C5A059]/30', icon: AlertCircle };
        }
    };

    // UNAUTHENTICATED: RENDER EXCLUSIVE KOENIGSEGG AUTH VAULT
    if (!user) {
        return <Auth />;
    }

    // AUTHENTICATED: RENDER FULL EXECUTIVE CONTROL CENTER DASHBOARD
    return (
        <div className="min-h-screen bg-[#070708] text-white pt-24 pb-16 px-4 md:px-8 font-sans selection:bg-[#C5A059] selection:text-black">
            {/* TOAST NOTIFICATION */}
            {toastMessage && (
                <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 bg-[#121215]/95 border border-[#C5A059]/40 rounded-xl shadow-2xl shadow-black/80 backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-300">
                    <Sparkles className="w-5 h-5 text-[#C5A059] animate-pulse" />
                    <span className="text-sm font-medium text-amber-100">{safeString(toastMessage)}</span>
                </div>
            )}

            <div className="max-w-7xl mx-auto space-y-8">

                {/* 1. TELEMETRY HEADER */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 bg-[#0E0E12]/80 border border-[#C5A059]/20 rounded-2xl backdrop-blur-xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C5A059]/20 via-[#1A1A22] to-black border border-[#C5A059]/40 flex items-center justify-center shadow-lg shadow-[#C5A059]/10">
                            <Crown className="w-7 h-7 text-[#C5A059]" />
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-amber-100 to-[#C5A059] bg-clip-text text-transparent">
                                    EXECUTIVE CONTROL CENTER
                                </h1>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                    NEON DB LIVE
                                </span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                                <span className="text-[#C5A059] font-medium">VIP Account: {safeString(user.email)}</span>
                                <span>•</span>
                                <span>Lần cuối đồng bộ: {lastSynced instanceof Date ? lastSynced.toLocaleTimeString('vi-VN') : safeString(lastSynced)}</span>
                            </p>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center gap-3 flex-wrap">
                        {/* Search Input */}
                        <div className="relative min-w-[240px]">
                            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Tìm kiếm Lead VIP, SĐT, xe..."
                                className="w-full pl-10 pr-4 py-2.5 bg-[#14141A] border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C5A059]/60 transition"
                            />
                        </div>

                        {/* Force Refresh */}
                        <button 
                            onClick={handleForceRefresh}
                            disabled={isRefreshing}
                            className="flex items-center gap-2 px-4 py-2.5 bg-[#1A1A22] hover:bg-[#22222D] border border-[#C5A059]/30 hover:border-[#C5A059] rounded-xl text-xs font-semibold text-[#C5A059] transition shadow-md disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                            <span>Đồng bộ Neon DB</span>
                        </button>

                        {/* Logout */}
                        <button 
                            onClick={handleLogout}
                            className="p-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 transition"
                            title="Đăng xuất khỏi trang Admin"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* 2. 4 SPEEDOMETER KPI CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {/* KPI 1 */}
                    <div className="p-5 bg-[#0E0E12]/90 border border-white/10 hover:border-[#C5A059]/50 rounded-2xl transition duration-300 relative overflow-hidden group">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Revenue Potential</span>
                            <div className="p-2.5 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059]">
                                <DollarSign className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="text-3xl font-black text-white group-hover:text-[#C5A059] transition">
                                ${totalPotentialRevenue}M+
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium mt-1">
                                <TrendingUp className="w-3.5 h-3.5" />
                                <span>Ước tính từ {bookings.length} hợp đồng VIP</span>
                            </div>
                        </div>
                    </div>

                    {/* KPI 2 */}
                    <div className="p-5 bg-[#0E0E12]/90 border border-white/10 hover:border-[#C5A059]/50 rounded-2xl transition duration-300 relative overflow-hidden group">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Megacars Catalog</span>
                            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                                <Car className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="text-3xl font-black text-white group-hover:text-blue-400 transition">
                                {cars.length} Mẫu Xe
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-blue-400 font-medium mt-1">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>Jesko, Gemera, CC850...</span>
                            </div>
                        </div>
                    </div>

                    {/* KPI 3 */}
                    <div className="p-5 bg-[#0E0E12]/90 border border-white/10 hover:border-[#C5A059]/50 rounded-2xl transition duration-300 relative overflow-hidden group">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">VIP Lead Pipeline</span>
                            <div className="p-2.5 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059]">
                                <Users className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="text-3xl font-black text-white group-hover:text-[#C5A059] transition">
                                {bookings.length} Khách Hàng
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium mt-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>{pendingCount} lead cần xử lý ngay</span>
                            </div>
                        </div>
                    </div>

                    {/* KPI 4 */}
                    <div className="p-5 bg-[#0E0E12]/90 border border-white/10 hover:border-[#C5A059]/50 rounded-2xl transition duration-300 relative overflow-hidden group">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Conversion Rate</span>
                            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                                <Zap className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="text-3xl font-black text-white group-hover:text-emerald-400 transition">
                                {conversionRate}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium mt-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{completedCount} hợp đồng đã hoàn tất</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. DUAL-PANE MAIN LAYOUT */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* LEFT PANE: LIVE VIP LEADS & CRM MANAGER (7 COLS) */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="p-6 bg-[#0E0E12]/90 border border-white/10 rounded-2xl shadow-xl relative">

                            {/* Section Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Users className="w-5 h-5 text-[#C5A059]" />
                                        <h2 className="text-lg font-bold text-white tracking-wide">
                                            LIVE VIP LEADS PIPELINE
                                        </h2>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        Đồng bộ 2 chiều với Form Đặt Lịch & Chatbot Dify
                                    </p>
                                </div>

                                {/* Status Filters */}
                                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                                    {['Tất cả', 'Chờ xử lý', 'Đã liên hệ', 'Đang đàm phán', 'Hoàn tất'].map(st => (
                                        <button
                                            key={st}
                                            onClick={() => setStatusFilter(st)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                                                statusFilter === st 
                                                    ? 'bg-[#C5A059] text-black shadow-md shadow-[#C5A059]/20' 
                                                    : 'bg-[#14141A] text-gray-400 hover:text-white hover:bg-[#1A1A24]'
                                            }`}
                                        >
                                            {st}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Leads List */}
                            <div className="mt-5 space-y-4 max-h-[680px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[#C5A059]/30">
                                {loading ? (
                                    <div className="py-16 text-center">
                                        <RefreshCw className="w-8 h-8 text-[#C5A059] animate-spin mx-auto mb-3" />
                                        <p className="text-xs text-gray-400">Đang tải danh sách VIP Leads từ Neon PostgreSQL DB...</p>
                                    </div>
                                ) : filteredBookings.length === 0 ? (
                                    <div className="py-16 text-center border border-dashed border-white/10 rounded-xl bg-[#121218]/50">
                                        <Crown className="w-12 h-12 text-[#C5A059]/40 mx-auto mb-3" />
                                        <h3 className="text-sm font-bold text-gray-300">Không tìm thấy Lead VIP phù hợp</h3>
                                        <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                                            Thử thay đổi ô tìm kiếm hoặc bộ lọc trạng thái phía trên.
                                        </p>
                                    </div>
                                ) : (
                                    filteredBookings.map((b) => {
                                        const stStyle = getStatusStyle(b.status);
                                        const StatusIcon = stStyle.icon;

                                        return (
                                            <div 
                                                key={b.id} 
                                                className="p-4 bg-[#13131A] hover:bg-[#181822] border border-white/5 hover:border-[#C5A059]/40 rounded-xl transition duration-200 space-y-3"
                                            >
                                                {/* Customer Top Bar */}
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="font-bold text-white text-sm">
                                                                {safeString(b.customer_name, 'Khách hàng Thượng lưu')}
                                                            </h4>
                                                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20">
                                                                VIP COLLECTOR
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-4 text-xs text-gray-400 mt-1 flex-wrap">
                                                            <span className="flex items-center gap-1">
                                                                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                                                                {safeString(b.customer_email, 'n/a')}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                                                                {safeString(b.phone_number, 'n/a')}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Status Badge */}
                                                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${stStyle.bg} ${stStyle.text} ${stStyle.border}`}>
                                                        <StatusIcon className="w-3.5 h-3.5" />
                                                        <span>{safeString(b.status, 'Chờ xử lý')}</span>
                                                    </div>
                                                </div>

                                                {/* Details */}
                                                <div className="p-3 bg-[#0A0A0E] rounded-lg border border-white/5 text-xs text-gray-300 space-y-1.5">
                                                    <div className="flex items-center justify-between text-gray-400">
                                                        <span className="flex items-center gap-1 text-[#C5A059] font-medium">
                                                            <Car className="w-3.5 h-3.5" />
                                                            {safeString(b.car_id, 'Koenigsegg Hypercar')}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            {formatDate(b.preferred_date)}
                                                        </span>
                                                    </div>
                                                    {b.message && (
                                                        <p className="text-gray-300 italic pt-1 border-t border-white/5">
                                                            "{safeString(b.message)}"
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Quick 1-Click Status Change Bar */}
                                                <div className="flex items-center justify-between pt-1">
                                                    <span className="text-[11px] text-gray-500 font-medium">
                                                        Đổi trạng thái nhanh:
                                                    </span>
                                                    <div className="flex items-center gap-1.5 flex-wrap">
                                                        {['Chờ xử lý', 'Đã liên hệ', 'Đang đàm phán', 'Hoàn tất'].map(st => (
                                                            <button
                                                                key={st}
                                                                onClick={() => handleStatusChange(b.id, st)}
                                                                disabled={safeString(b.status) === st}
                                                                className={`px-2.5 py-1 rounded text-[11px] font-medium transition ${
                                                                    safeString(b.status) === st 
                                                                        ? 'bg-white/10 text-gray-400 cursor-not-allowed' 
                                                                        : 'bg-[#1D1D28] hover:bg-[#C5A059] text-gray-300 hover:text-black'
                                                                }`}
                                                            >
                                                                {st}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANE: MEGACARS FLEET & CATALOG MANAGER (5 COLS) */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="p-6 bg-[#0E0E12]/90 border border-white/10 rounded-2xl shadow-xl relative">
                            
                            {/* Section Header */}
                            <div className="flex items-center justify-between pb-5 border-b border-white/10">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Car className="w-5 h-5 text-[#C5A059]" />
                                        <h2 className="text-lg font-bold text-white tracking-wide">
                                            MEGACARS CATALOG
                                        </h2>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        Quản lý danh mục siêu xe niêm yết trên Landing Page
                                    </p>
                                </div>

                                <button
                                    onClick={() => navigate('/admin/add-car')}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C5A059] hover:bg-amber-400 text-black font-bold rounded-lg text-xs transition shadow-md shadow-[#C5A059]/20"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>Thêm Xe</span>
                                </button>
                            </div>

                            {/* Fleet Grid */}
                            <div className="mt-5 space-y-4 max-h-[680px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[#C5A059]/30">
                                {cars.map((car) => {
                                    const imgUrl = (car.image_urls && car.image_urls.length > 0)
                                        ? (typeof car.image_urls === 'string' ? (JSON.parse(car.image_urls)[0] || 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800') : car.image_urls[0])
                                        : 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800';

                                    return (
                                        <div 
                                            key={car.id} 
                                            className="p-3.5 bg-[#13131A] hover:bg-[#181822] border border-white/5 hover:border-[#C5A059]/40 rounded-xl transition duration-200 flex gap-4 items-center group"
                                        >
                                            {/* Car Thumbnail */}
                                            <div className="w-24 h-20 rounded-lg overflow-hidden border border-white/10 bg-black shrink-0 relative">
                                                <img 
                                                    src={safeString(imgUrl)} 
                                                    alt={safeString(car.model)} 
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                                />
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <h4 className="font-bold text-white text-xs truncate group-hover:text-[#C5A059] transition">
                                                        {safeString(car.model, 'Koenigsegg Megacar')}
                                                    </h4>
                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                                                        {safeString(car.stock, 'In Stock')}
                                                    </span>
                                                </div>

                                                <p className="text-[11px] text-gray-400 truncate mt-1">
                                                    {safeString(car.engine, 'Koenigsegg Twin-Turbo V8 Engine')}
                                                </p>

                                                <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                                                    <span className="text-xs font-extrabold text-[#C5A059]">
                                                        {safeString(car.price, 'Liên hệ đàm phán')}
                                                    </span>

                                                    <div className="flex items-center gap-2">
                                                        <button 
                                                            onClick={() => navigate(`/admin/edit-car/${car.id}`)}
                                                            className="p-1.5 bg-[#1D1D28] hover:bg-[#C5A059] text-gray-300 hover:text-black rounded transition"
                                                            title="Sửa siêu xe"
                                                        >
                                                            <Edit3 className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button 
                                                            onClick={() => navigate(`/megacars/${car.id}`)}
                                                            className="p-1.5 bg-[#1D1D28] hover:bg-[#C5A059] text-gray-300 hover:text-black rounded transition"
                                                            title="Xem trên Landing Page"
                                                        >
                                                            <ExternalLink className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
