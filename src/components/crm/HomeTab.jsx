import React, { useState } from 'react';
import { 
    DollarSign, TrendingUp, Award, ArrowUpRight, Car, ChevronRight, 
    PieChart, ShieldCheck, 
    Calendar, Clock, CheckCircle2, UserCheck, Sparkles, Check
} from 'lucide-react';

import RevenueTrendChart from './analytics/RevenueTrendChart';
import RegionalPipelineChart from './analytics/RegionalPipelineChart';
import DealFunnelMetrics from './analytics/DealFunnelMetrics';
import SalesLeaderboardTable from './analytics/SalesLeaderboardTable';
import ScheduleModal from './ScheduleModal';

export default function HomeTab({ bookings = [], loading = false, onNavigateToLeads }) {
    const [toast, setToast] = useState({ show: false, message: '' });
    const [isScheduleOpen, setIsScheduleOpen] = useState(false);

    const showNotification = (msg) => {
        setToast({ show: true, message: msg });
        setTimeout(() => setToast({ show: false, message: '' }), 4000);
    };

    const salesReps = [
        'Nguyễn Văn A (Senior Advisor)',
        'Trần Thị B (Global VIP Mgr)',
        'Lê Hoàng C (Head of APAC)',
        'Marcus Vance (Americas Senior Rep)'
    ];

    const getCarPrice = (model) => {
        if (!model) return '$3.000.000';
        if (model.includes('Jesko Absolut')) return '$3.400.000';
        if (model.includes('Jesko Attack')) return '$3.000.000';
        if (model.includes('Gemera HV8')) return '$2.100.000';
        if (model.includes('Gemera TFG')) return '$1.700.000';
        if (model.includes('CC850')) return '$3.650.000';
        if (model.includes('Regera')) return '$2.000.000';
        if (model.includes('Agera')) return '$2.500.000';
        if (model.includes('One:1')) return '$2.800.000';
        return '$2.500.000';
    };

    const getWinProb = (status) => {
        switch (status) {
            case 'Hoàn tất':
                return { prob: '100%', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
            case 'Đã liên hệ':
                return { prob: '75%', badge: 'bg-green-500/10 text-green-400 border-green-500/20' };
            case 'Đang đàm phán':
                return { prob: '85%', badge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' };
            case 'Hủy':
                return { prob: '0%', badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20' };
            default:
                return { prob: '50%', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20' };
        }
    };

    // Dynamically map bookings from Neon DB or fallback to defaults
    const topDeals = (bookings && bookings.length > 0)
        ? bookings.map((b, idx) => {
            const { prob, badge } = getWinProb(b.status);
            return {
                id: b.id,
                customer: b.customer_name || 'Khách Hàng VIP',
                car: b.car_id || 'Koenigsegg Hypercar',
                value: getCarPrice(b.car_id),
                winProb: prob,
                probBadge: badge,
                salesRep: salesReps[idx % salesReps.length]
            };
        })
        : [
            {
                id: 1,
                customer: 'Hoàng Hoàng (VIP Member)',
                car: 'Jesko Absolut (Ghost White)',
                value: '$3.400.000',
                winProb: '85%',
                probBadge: 'bg-green-500/10 text-green-400 border-green-500/20',
                salesRep: 'Nguyễn Văn A (Senior Advisor)'
            },
            {
                id: 2,
                customer: 'Alexander Wright (Collector)',
                car: 'Gemera HV8 (Carbon Bare)',
                value: '$2.100.000',
                winProb: '60%',
                probBadge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
                salesRep: 'Trần Thị B (Global VIP Mgr)'
            },
            {
                id: 3,
                customer: 'Dr. Henrik Lindqvist',
                car: 'CC850 50th Edition',
                value: '$3.650.000',
                winProb: '90%',
                probBadge: 'bg-green-500/10 text-green-400 border-green-500/20',
                salesRep: 'Lê Hoàng C (Head of APAC)'
            }
        ];

    return (
        <div className="space-y-8 animate-fadeIn relative">
            {/* Toast Notification Banner */}
            {toast.show && (
                <div className="fixed top-6 right-6 z-50 bg-neutral-900 border border-yellow-500/60 text-yellow-300 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
                    <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-400 shrink-0">
                        <Check size={18} />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-white block uppercase tracking-wider">Chỉ Đạo CEO Đã Thực Hiện</span>
                        <span className="text-xs text-neutral-300">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Header section for Home Command Center */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-neutral-950/60 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-yellow-500 uppercase tracking-widest mb-1">
                        <ShieldCheck size={16} />
                        <span>CEO COMMAND CENTER • ULTIMATE EXECUTIVE VIEW</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-light tracking-wider uppercase text-white">Trung Tâm Điều Hành & Can Thiệp Nhanh</h1>
                    <p className="text-neutral-400 text-xs md:text-sm mt-1">Giám sát doanh thu toàn cầu, cảnh báo tắc nghẽn thương vụ và phê duyệt ưu đãi trực tiếp</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="bg-neutral-900/90 border border-yellow-500/40 px-5 py-2.5 rounded-xl text-right shadow-[0_0_20px_rgba(212,175,55,0.12)]">
                        <span className="text-[11px] text-neutral-400 block uppercase font-medium">Doanh Thu Mục Tiêu Q3</span>
                        <span className="text-base font-bold text-yellow-400 font-mono">$60.000.000 (76.3%)</span>
                    </div>
                </div>
            </div>

            {/* Financial & Money Stats Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Doanh thu đã chốt */}
                <div className="bg-gradient-to-br from-neutral-900 via-neutral-900/90 to-neutral-950 border border-yellow-500/30 rounded-2xl p-6 relative overflow-hidden group shadow-[0_0_20px_rgba(212,175,55,0.05)] hover:border-yellow-500/60 transition-all">
                    <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full" />
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Doanh Thu Đã Chốt (YTD)</span>
                        <div className="p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-500">
                            <DollarSign size={20} />
                        </div>
                    </div>
                    <div className="text-3xl md:text-4xl font-light text-white mb-2 font-mono">$45.800.000</div>
                    <div className="flex items-center gap-2 text-xs">
                        <span className="flex items-center text-green-400 font-semibold bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                            <ArrowUpRight size={14} /> +18.4%
                        </span>
                        <span className="text-neutral-500">so với cùng kỳ năm ngoái</span>
                    </div>
                </div>

                {/* Pipeline Value */}
                <div className="bg-gradient-to-br from-neutral-900 via-neutral-900/90 to-neutral-950 border border-orange-500/30 rounded-2xl p-6 relative overflow-hidden group shadow-[0_0_20px_rgba(255,102,0,0.05)] hover:border-orange-500/60 transition-all">
                    <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full" />
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Giá Trị Pipeline Đàm Phán</span>
                        <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-500">
                            <TrendingUp size={20} />
                        </div>
                    </div>
                    <div className="text-3xl md:text-4xl font-light text-white mb-2 font-mono">$128.500.000</div>
                    <div className="flex items-center gap-2 text-xs">
                        <span className="text-neutral-300 font-medium bg-neutral-800 px-2 py-0.5 rounded border border-white/10">32 Hợp đồng</span>
                        <span className="text-neutral-500">đang thương lượng mua xe</span>
                    </div>
                </div>

                {/* Giá trị trung bình / hợp đồng */}
                <div className="bg-gradient-to-br from-neutral-900 via-neutral-900/90 to-neutral-950 border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-white/20 transition-all">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Giá Trị TB / Hợp Đồng (AOV)</span>
                        <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                            <Award size={20} />
                        </div>
                    </div>
                    <div className="text-3xl md:text-4xl font-light text-white mb-2 font-mono">$3.810.000</div>
                    <div className="flex items-center gap-2 text-xs">
                        <span className="text-neutral-400">Phân khúc:</span>
                        <span className="text-yellow-400 font-semibold">Jesko & Gemera HV8</span>
                    </div>
                </div>
            </div>

            {/* EXECUTIVE ANALYTICS ROW 1: Revenue Trend & Regional Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RevenueTrendChart />
                <RegionalPipelineChart />
            </div>

            {/* EXECUTIVE ANALYTICS ROW 2: Deal Funnel & Sales Leaderboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DealFunnelMetrics />
                <SalesLeaderboardTable />
            </div>

            {/* Conversion Rate & Executive Schedule Split Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Conversion Stats (2 cols) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Tỉ Lệ Chốt Đơn Tổng Thể (Win Rate)</h3>
                                <p className="text-xs text-neutral-400 mt-1">Từ Lead chưa xác minh đến Hợp đồng đã nhận cọc</p>
                            </div>
                            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                <PieChart size={20} />
                            </div>
                        </div>

                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="text-5xl font-light text-white font-mono">14.2%</span>
                            <span className="flex items-center text-xs text-green-400 font-semibold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                                <ArrowUpRight size={14} /> +2.1% tháng này
                            </span>
                        </div>

                        <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden mb-4 p-0.5 border border-white/5">
                            <div className="bg-gradient-to-r from-blue-500 via-amber-500 to-yellow-400 h-full rounded-full w-[14.2%]" />
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center text-xs">
                            <div className="bg-neutral-900/80 p-3 rounded-xl border border-white/5">
                                <span className="text-neutral-500 block mb-1">Tổng Leads</span>
                                <span className="font-semibold text-white font-mono text-sm">225</span>
                            </div>
                            <div className="bg-neutral-900/80 p-3 rounded-xl border border-white/5">
                                <span className="text-neutral-500 block mb-1">Lái Thử / Xem Xe</span>
                                <span className="font-semibold text-white font-mono text-sm">95 (42.2%)</span>
                            </div>
                            <div className="bg-neutral-900/80 p-3 rounded-xl border border-white/5">
                                <span className="text-neutral-500 block mb-1">Đã Đặt Cọc</span>
                                <span className="font-semibold text-emerald-400 font-mono text-sm">32 (14.2%)</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Tỉ Lệ Chuyển Đổi Lịch Hẹn Xem Xe</h3>
                                <p className="text-xs text-neutral-400 mt-1">Lead đăng ký &rarr; Xác nhận xem xe tại Factory / Dealer</p>
                            </div>
                            <div className="p-2.5 rounded-xl bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                <Car size={20} />
                            </div>
                        </div>

                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="text-5xl font-light text-white font-mono">42.5%</span>
                            <span className="flex items-center text-xs text-neutral-400 font-medium">Mục tiêu: 45.0%</span>
                        </div>

                        <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden mb-4 p-0.5 border border-white/5">
                            <div className="bg-gradient-to-r from-orange-500 to-yellow-400 h-full rounded-full w-[42.5%]" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs">
                            <div className="bg-neutral-900/80 p-3.5 rounded-xl border border-white/5 flex justify-between items-center">
                                <span className="text-neutral-400">Thời gian phản hồi TB</span>
                                <span className="font-semibold text-yellow-400 font-mono">18 Phút</span>
                            </div>
                            <div className="bg-neutral-900/80 p-3.5 rounded-xl border border-white/5 flex justify-between items-center">
                                <span className="text-neutral-400">Tỉ lệ hủy lịch xem xe</span>
                                <span className="font-semibold text-red-400 font-mono">3.1% (Thấp)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* EXECUTIVE SCHEDULE WIDGET (1 col) */}
                <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Lịch Trình CEO & Tiếp Khách VIP</h3>
                                <p className="text-xs text-neutral-400 mt-1">Lịch gặp mặt trực tiếp khách UHNW</p>
                            </div>
                            <Calendar size={18} className="text-yellow-500" />
                        </div>

                        <div className="space-y-3.5 text-xs">
                            <div className="bg-neutral-900/80 border-l-4 border-yellow-500 p-3.5 rounded-r-xl space-y-1.5 border border-white/5">
                                <div className="flex items-center justify-between text-yellow-500 font-semibold">
                                    <span className="flex items-center gap-1.5"><Clock size={13} /> 10:00 AM • Hôm nay</span>
                                    <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-[10px]">Ängelholm Factory</span>
                                </div>
                                <h4 className="font-bold text-white text-sm">Đoàn Tỷ Phú Monaco (Jesko Custom)</h4>
                                <p className="text-neutral-400 text-xs">Dẫn đoàn xem dây chuyền lắp ráp và chốt option carbon.</p>
                            </div>

                            <div className="bg-neutral-900/80 border-l-4 border-blue-500 p-3.5 rounded-r-xl space-y-1.5 border border-white/5">
                                <div className="flex items-center justify-between text-blue-400 font-semibold">
                                    <span className="flex items-center gap-1.5"><Clock size={13} /> 03:30 PM • Hôm nay</span>
                                    <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px]">Online Video Call</span>
                                </div>
                                <h4 className="font-bold text-white text-sm">Thương Lượng Hợp Đồng CC850 (Dubai)</h4>
                                <p className="text-neutral-400 text-xs">Họp duyệt bản thảo hợp đồng $3.65M với Dr. Henrik Lindqvist.</p>
                            </div>

                            <div className="bg-neutral-900/80 border-l-4 border-emerald-500 p-3.5 rounded-r-xl space-y-1.5 border border-white/5">
                                <div className="flex items-center justify-between text-emerald-400 font-semibold">
                                    <span className="flex items-center gap-1.5"><Clock size={13} /> 09:00 AM • Ngày mai</span>
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px]">VIP Lounge</span>
                                </div>
                                <h4 className="font-bold text-white text-sm">Ăn Sáng Cùng Nhà Báo Siêu Xe TopGear</h4>
                                <p className="text-neutral-400 text-xs">Phỏng vấn độc quyền về công nghệ động cơ Dark Matter.</p>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={() => setIsScheduleOpen(true)}
                        className="w-full mt-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 rounded-xl text-xs font-semibold text-neutral-300 hover:text-white uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                        <UserCheck size={15} fill="none" />
                        <span>Xem Lịch Đầy Đủ</span>
                    </button>
                </div>
            </div>

            {/* TOP VALUE PENDING DEALS WITH CEO ACTIONS */}
            <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Các Thương Vụ Đang Đàm Phán Lớn Nhất (Top Deals)</h3>
                            <span className="px-2.5 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                Neon DB: {topDeals.length} Deals
                            </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Danh sách thương vụ được đồng bộ trực tiếp từ Database Neon Postgres</p>
                    </div>
                    <button 
                        onClick={onNavigateToLeads}
                        className="text-xs text-yellow-500 hover:text-yellow-400 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                        title="Chuyển sang Quản lý Leads toàn bộ"
                    >
                        <span>Xem toàn bộ ({topDeals.length})</span>
                        <ChevronRight size={14} />
                    </button>
                </div>

                <div className="overflow-x-auto max-h-[460px] overflow-y-auto scrollbar-thin">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead className="sticky top-0 z-20 bg-neutral-950 border-b border-white/15">
                            <tr className="bg-neutral-950">
                                <th className="px-5 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15">Khách Hàng VIP</th>
                                <th className="px-5 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15">Dòng Xe Quan Tâm</th>
                                <th className="px-5 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15">Giá Trị Dự Kiến</th>
                                <th className="px-5 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15">Xác Suất Chốt</th>
                                <th className="px-5 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15">Sales Phụ Trách</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-neutral-300">
                            {topDeals.map((deal) => (
                                <tr 
                                    key={deal.id} 
                                    onClick={onNavigateToLeads}
                                    className="hover:bg-white/[0.03] transition-colors cursor-pointer group"
                                    title="Click để mở chi tiết Lead"
                                >
                                    <td className="px-5 py-4 font-medium text-white group-hover:text-yellow-400 transition-colors flex items-center gap-2">
                                        <span>{deal.customer}</span>
                                        <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity text-yellow-500" />
                                    </td>
                                    <td className="px-5 py-4 text-yellow-400 font-semibold">{deal.car}</td>
                                    <td className="px-5 py-4 text-emerald-400 font-semibold font-mono">{deal.value}</td>
                                    <td className="px-5 py-4">
                                        <span className={`px-2.5 py-1 rounded-full border text-xs font-semibold font-mono ${deal.probBadge}`}>
                                            {deal.winProb}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-xs text-neutral-400">{deal.salesRep}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Schedule Details Modal */}
            <ScheduleModal 
                isOpen={isScheduleOpen} 
                onClose={() => setIsScheduleOpen(false)} 
            />
        </div>
    );
}
