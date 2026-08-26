import React, { useEffect, useState, useRef } from 'react';
import { getBookings, updateBookingStatus, getCurrentUser, signOutUser } from '../core/neonClient';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calendar, Phone, Mail, MessageSquare, Car, Clock, CheckCircle, XCircle, AlertCircle, LayoutDashboard, Users, BarChart2, Settings, FileText, Briefcase, PieChart, Flame, PhoneCall, Filter, RefreshCw, DollarSign, Lock, X, Check, RotateCcw, Sliders, Globe, Sparkles, LogOut, ExternalLink } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import InsightBanner from '../components/ui/InsightBanner';
import TrendChart from '../components/ui/TrendChart';

// Import New CRM Tabs & Components
import HomeTab from '../components/crm/HomeTab';
import LeadsTab from '../components/crm/LeadsTab';
import ReportsTab from '../components/crm/ReportsTab';
import HrTab from '../components/crm/HrTab';
import CarsTab from '../components/crm/CarsTab';
import GoldToast from '../components/crm/GoldToast';

export default function Crm() {
    const [activeTab, setActiveTab] = useState('home'); // 'home' | 'ceo' | 'leads' | 'cars' | 'reports' | 'hr'
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Toast Notification state
    const [toastData, setToastData] = useState({ show: false, title: '', message: '', time: '' });
    const prevBookingsCountRef = useRef(0);

    // Interactive Filter & Time Range States
    const [dateRange, setDateRange] = useState('Hôm nay'); // 'Hôm nay' | '7 ngày' | 'Tháng này'
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filterModel, setFilterModel] = useState('Tất cả');
    const [filterStatus, setFilterStatus] = useState('Tất cả');
    const [filterRegion, setFilterRegion] = useState('Tất cả');

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const user = getCurrentUser();
        if (!user) {
            navigate('/auth', { state: { from: location } });
            return;
        }
        loadData();

        // Setup 15s polling for new VIP leads
        const interval = setInterval(async () => {
            try {
                const latestBookings = await getBookings();
                if (latestBookings && latestBookings.length > prevBookingsCountRef.current && prevBookingsCountRef.current > 0) {
                    const newLead = latestBookings[0];
                    setToastData({
                        show: true,
                        title: 'VIP LEAD MỚI ĐĂNG KÝ',
                        message: `${newLead.customer_name || 'Khách hàng VIP'} vừa đăng ký trải nghiệm ${newLead.car_id || 'Koenigsegg'}!`,
                        time: 'Vừa xong'
                    });
                }
                if (latestBookings) {
                    prevBookingsCountRef.current = latestBookings.length;
                    setBookings(latestBookings);
                }
            } catch (e) {
                console.error('Polling error:', e);
            }
        }, 15000);

        return () => clearInterval(interval);
    }, [navigate, location]);

    const handleLogout = () => {
        signOutUser();
        navigate('/');
    };

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await getBookings();
            if (data) {
                prevBookingsCountRef.current = data.length;
            }
            setBookings(data || []);
        } catch (err) {
            setError(err.message || 'Failed to load bookings.');
        } finally {
            setLoading(false);
        }
    };

    const handleSyncData = async () => {
        setIsRefreshing(true);
        try {
            const data = await getBookings();
            setBookings(data);
        } catch (err) {
            setError(err.message || 'Lỗi đồng bộ dữ liệu');
        } finally {
            setTimeout(() => setIsRefreshing(false), 500);
        }
    };

    const activeFiltersCount = (filterModel !== 'Tất cả' ? 1 : 0) + (filterStatus !== 'Tất cả' ? 1 : 0) + (filterRegion !== 'Tất cả' ? 1 : 0);

    const resetFilters = () => {
        setFilterModel('Tất cả');
        setFilterStatus('Tất cả');
        setFilterRegion('Tất cả');
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await updateBookingStatus(id, newStatus);
            // Update local state to reflect change without full reload
            setBookings(prev => 
                prev.map(b => b.id === id ? { ...b, status: newStatus } : b)
            );
        } catch (err) {
            alert('Lỗi cập nhật trạng thái: ' + err.message);
        }
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'Chờ xử lý':
                return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"><AlertCircle size={12} /> Chờ xử lý</span>;
            case 'Đã liên hệ':
                return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20"><Phone size={12} /> Đã liên hệ</span>;
            case 'Đã thanh toán':
                return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><DollarSign size={12} /> Đã thanh toán</span>;
            case 'Hoàn tất':
                return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/20"><Lock size={12} /> 🔒 Hoàn tất (Khóa)</span>;
            case 'Hủy':
                return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20"><Lock size={12} /> 🔒 Đã Hủy (Khóa)</span>;
            default:
                return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-500/10 text-gray-400 border border-gray-500/20">{status}</span>;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white pt-24">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <p className="tracking-widest uppercase text-sm text-neutral-400">Loading Koenigsegg CRM...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 bg-[#050505] flex-shrink-0 hidden md:flex flex-col pt-8 pb-8">
                <div className="px-6 mb-8 flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')} title="Về Trang chủ Koenigsegg">
                    <div className="relative">
                        <img 
                            src="/ghost-logo.png" 
                            alt="Koenigsegg Ghost Emblem" 
                            className="h-7 w-auto ghost-emblem-aura transition-transform duration-300 group-hover:scale-110" 
                        />
                    </div>
                    <h2 className="text-base font-light tracking-[0.3em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-200 to-yellow-500 brand-text-flare drop-shadow-[0_2px_10px_rgba(255,215,0,0.3)]">
                        KOENIGSEGG
                    </h2>
                </div>
                
                <nav className="flex-1 px-4 space-y-1">
                    <button 
                        type="button" 
                        onClick={() => setActiveTab('home')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'home' ? 'text-white bg-white/10 border border-white/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <LayoutDashboard size={18} className={activeTab === 'home' ? 'text-orange-500' : ''} />
                        <span className="text-sm font-medium">Trang chủ CRM</span>
                    </button>

                    <button 
                        type="button" 
                        onClick={() => setActiveTab('ceo')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'ceo' ? 'text-white bg-white/10 border border-white/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <BarChart2 size={18} className={activeTab === 'ceo' ? 'text-orange-500' : ''} />
                        <span className="text-sm font-medium">Bảng điều khiển CEO</span>
                    </button>

                    <button 
                        type="button" 
                        onClick={() => setActiveTab('leads')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'leads' ? 'text-white bg-white/10 border border-white/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Users size={18} className={activeTab === 'leads' ? 'text-orange-500' : ''} />
                        <span className="text-sm font-medium">Quản lý Leads</span>
                    </button>

                    <button 
                        type="button" 
                        onClick={() => setActiveTab('cars')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'cars' ? 'text-white bg-white/10 border border-white/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Car size={18} className={activeTab === 'cars' ? 'text-orange-500' : 'text-yellow-500'} />
                        <span className="text-sm font-medium">Quản lý Kho Xe</span>
                    </button>

                    <button 
                        type="button" 
                        onClick={() => setActiveTab('reports')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'reports' ? 'text-white bg-white/10 border border-white/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <FileText size={18} className={activeTab === 'reports' ? 'text-orange-500' : ''} />
                        <span className="text-sm font-medium">Báo cáo Doanh thu</span>
                    </button>

                    <button 
                        type="button" 
                        onClick={() => setActiveTab('hr')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'hr' ? 'text-white bg-white/10 border border-white/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Briefcase size={18} className={activeTab === 'hr' ? 'text-orange-500' : ''} />
                        <span className="text-sm font-medium">Nhân sự</span>
                    </button>
                </nav>

                <div className="px-4 mt-auto space-y-2 pt-4 border-t border-white/10">
                    <button 
                        type="button" 
                        onClick={() => navigate('/')}
                        className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-xs font-semibold"
                    >
                        <ExternalLink size={16} />
                        <span>Xem Trang Khách Hàng</span>
                    </button>

                    <button 
                        type="button" 
                        onClick={handleLogout}
                        className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors text-xs font-semibold uppercase tracking-wider"
                    >
                        <LogOut size={16} />
                        <span>Đăng xuất CRM</span>
                    </button>
                </div>
            </aside>

            {/* Main Content View */}
            <main className="flex-1 flex flex-col pt-8 pb-16 px-4 md:px-8 max-h-screen overflow-y-auto">
                <div className="max-w-7xl mx-auto w-full">
                    
                    {/* Render active tab content */}
                    {activeTab === 'home' && <HomeTab bookings={bookings} loading={loading} onNavigateToLeads={() => setActiveTab('leads')} />}

                    {activeTab === 'ceo' && (
                        <div>
                            {/* Header */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                                <div>
                                    <h1 className="text-3xl font-light tracking-wider mb-2 uppercase">Báo cáo & Phân tích (CEO Dashboard)</h1>
                                    <p className="text-neutral-400 text-sm">Theo dõi phễu chuyển đổi, hành vi khách hàng và xu hướng thị trường (Tự động đồng bộ)</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <button 
                                        onClick={handleSyncData}
                                        className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-white/10 rounded-lg text-sm text-neutral-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                                        title="Đồng bộ dữ liệu từ Neon DB"
                                    >
                                        <RefreshCw size={14} className={isRefreshing ? 'animate-spin text-yellow-500' : ''} />
                                        <span>{isRefreshing ? 'Đang đồng bộ...' : 'Đồng bộ dữ liệu'}</span>
                                    </button>

                                    {/* Interactive Time Range Bar */}
                                    <div className="flex items-center bg-neutral-900 border border-white/10 rounded-lg p-1">
                                        {['Hôm nay', '7 ngày', 'Tháng này'].map((range) => (
                                            <button 
                                                key={range}
                                                onClick={() => setDateRange(range)}
                                                className={`px-4 py-1.5 text-xs font-medium rounded transition-all cursor-pointer ${
                                                    dateRange === range 
                                                        ? 'bg-white/10 text-white font-bold shadow border border-white/10' 
                                                        : 'text-neutral-400 hover:text-white'
                                                }`}
                                            >
                                                {range}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Interactive Filter Button */}
                                    <button 
                                        onClick={() => setIsFilterOpen(true)}
                                        className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm transition-all cursor-pointer ${
                                            activeFiltersCount > 0 
                                                ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/40 font-semibold shadow-[0_0_15px_rgba(234,179,8,0.1)]' 
                                                : 'bg-neutral-900 border-white/10 text-neutral-300 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        <Filter size={14} className={activeFiltersCount > 0 ? 'text-yellow-400' : ''} />
                                        <span>Bộ lọc</span>
                                        {activeFiltersCount > 0 && (
                                            <span className="w-5 h-5 rounded-full bg-yellow-500 text-black text-[11px] font-bold flex items-center justify-center">
                                                {activeFiltersCount}
                                            </span>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-6 py-4 rounded mb-8">
                                    {error}
                                </div>
                            )}

                            {/* AI Insight Banner */}
                            <InsightBanner />

                            {/* Stat Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <StatCard 
                                    title="Tỉ lệ chuyển đổi" 
                                    value="8.5%" 
                                    subtext="0/0 khách chốt thành công" 
                                    icon={PieChart} 
                                    color="blue"
                                />
                                <StatCard 
                                    title="Lead tiềm năng (HOT/WARM)" 
                                    value="12" 
                                    subtext="0 lead chất lượng cao" 
                                    icon={Flame} 
                                    color="orange"
                                    subtextValue="3 HOT"
                                    subtextLabel="9 WARM"
                                />
                                <StatCard 
                                    title="Trung bình số khách" 
                                    value="4.2" 
                                    subtext="Khách / máy/ca/cửa hàng/booking" 
                                    icon={Users} 
                                    color="green"
                                    subtextValue="Quy mô phổ biến:"
                                    subtextLabel="1 - 4 khách"
                                />
                                <StatCard 
                                    title="Đang cần tư vấn" 
                                    value="5" 
                                    subtext="Gồm 0 Mới & 0 Đang đàm phán" 
                                    icon={PhoneCall} 
                                    color="yellow"
                                    subtextValue="* Cần Sales"
                                    subtextLabel="chủ động tương tác"
                                />
                            </div>

                            {/* Chart */}
                            <TrendChart />
                        </div>
                    )}

                    {activeTab === 'leads' && (
                        <LeadsTab 
                            bookings={bookings}
                            loading={loading}
                            error={error}
                            getStatusBadge={getStatusBadge}
                            handleStatusChange={handleStatusChange}
                            setBookings={setBookings}
                        />
                    )}

                    {activeTab === 'cars' && <CarsTab />}

                    {activeTab === 'reports' && <ReportsTab />}

                    {activeTab === 'hr' && <HrTab />}
                </div>
            </main>

            {/* Filter Modal Dialog */}
            {isFilterOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
                    <div className="bg-neutral-950 border border-white/15 rounded-2xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="flex items-center gap-2.5">
                                <Sliders size={20} className="text-yellow-500" />
                                <h3 className="text-base font-bold text-white uppercase tracking-wider">Bộ Lọc Dữ Liệu Báo Cáo CEO</h3>
                            </div>
                            <button 
                                onClick={() => setIsFilterOpen(false)}
                                className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Dòng xe */}
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                <Car size={14} className="text-yellow-500" /> Mẫu Siêu Xe Koenigsegg
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {['Tất cả', 'Jesko Absolut', 'Jesko Attack', 'Gemera HV8', 'Gemera TFG', 'CC850'].map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => setFilterModel(m)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                            filterModel === m 
                                                ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50' 
                                                : 'bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white'
                                        }`}
                                    >
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Trạng thái hợp đồng */}
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                <CheckCircle size={14} className="text-yellow-500" /> Trạng Thái Thương Vụ
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {['Tất cả', 'Chờ xử lý', 'Đã liên hệ', 'Đã thanh toán', 'Hoàn tất', 'Hủy'].map((st) => (
                                    <button
                                        key={st}
                                        onClick={() => setFilterStatus(st)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                            filterStatus === st 
                                                ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50' 
                                                : 'bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white'
                                        }`}
                                    >
                                        {st}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Thị trường khu vực */}
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                <Globe size={14} className="text-yellow-500" /> Thị Trường Khách Hàng
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {['Tất cả', 'Bắc Mỹ (Americas)', 'Châu Âu (EMEA)', 'Châu Á (APAC)', 'Trung Đông (Middle East)'].map((r) => (
                                    <button
                                        key={r}
                                        onClick={() => setFilterRegion(r)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                            filterRegion === r 
                                                ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50' 
                                                : 'bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white'
                                        }`}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-4 border-t border-white/10 flex gap-3">
                            <button
                                onClick={resetFilters}
                                className="py-3 px-4 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-400 hover:text-white text-xs font-semibold uppercase rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                            >
                                <RotateCcw size={14} />
                                <span>Đặt Lại</span>
                            </button>
                            <button
                                onClick={() => setIsFilterOpen(false)}
                                className="flex-1 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 cursor-pointer flex items-center justify-center gap-1.5"
                            >
                                <Check size={15} />
                                <span>Áp Dụng Bộ Lọc ({activeFiltersCount})</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Gold Toast Notification */}
            <GoldToast 
                show={toastData.show}
                title={toastData.title}
                message={toastData.message}
                time={toastData.time}
                onClose={() => setToastData(prev => ({ ...prev, show: false }))}
                onAction={() => {
                    setActiveTab('leads');
                    setToastData(prev => ({ ...prev, show: false }));
                }}
            />
        </div>
    );
}

