import React, { useState, useEffect } from 'react';
import { 
    BarChart3, PieChart as PieIcon, LineChart, Download, Calendar, 
    TrendingUp, Sparkles, DollarSign, Award, ArrowUpRight, Filter, Clock, Layers, CheckCircle2,
    Star, ShieldCheck, MessageSquare, RefreshCw
} from 'lucide-react';
import { fetchReviews } from '../../core/neonClient';
import { exportToCSV } from '../../utils/exportUtils';

export default function ReportsTab() {
    const [timeRange, setTimeRange] = useState('year'); // '30days' | 'quarter' | 'year' | 'all'
    const [hoveredPoint, setHoveredPoint] = useState(null);
    const [crmReviews, setCrmReviews] = useState([]);
    const [loadingCrmReviews, setLoadingCrmReviews] = useState(true);

    const loadCrmReviews = async () => {
        setLoadingCrmReviews(true);
        try {
            const data = await fetchReviews();
            setCrmReviews(data);
        } catch (e) {
            console.error('Lỗi nạp reviews cho CRM Reports:', e);
        } finally {
            setLoadingCrmReviews(false);
        }
    };

    useEffect(() => {
        loadCrmReviews();
    }, []);

    // Dữ liệu tổng quan theo mốc thời gian
    const SUMMARY_DATA = {
        '30days': { label: '30 Ngày Qua', totalRevenue: '$18.4M', totalDeals: 5, growth: '+14.2%', avgDeal: '$3.68M' },
        'quarter': { label: 'Quý 3/2026', totalRevenue: '$42.5M', totalDeals: 11, growth: '+19.8%', avgDeal: '$3.86M' },
        'year': { label: 'Năm 2026', totalRevenue: '$89.6M', totalDeals: 31, growth: '+24.5%', avgDeal: '$2.89M' },
        'all': { label: 'Tất Cả Thời Gian', totalRevenue: '$156.2M', totalDeals: 58, growth: '+32.1%', avgDeal: '$2.69M' }
    };

    const currentSummary = SUMMARY_DATA[timeRange];

    // Dữ liệu biểu đồ xu hướng 12 tháng năm 2026
    const MONTHLY_TREND = [
        { month: 'Tháng 1', revenue: 4.2, deals: 1, x: 20, y: 175 },
        { month: 'Tháng 2', revenue: 5.8, deals: 2, x: 88, y: 145 },
        { month: 'Tháng 3', revenue: 6.5, deals: 2, x: 156, y: 132 },
        { month: 'Tháng 4', revenue: 7.2, deals: 3, x: 224, y: 119 },
        { month: 'Tháng 5', revenue: 5.0, deals: 2, x: 292, y: 160 },
        { month: 'Tháng 6', revenue: 8.4, deals: 3, x: 360, y: 97 },
        { month: 'Tháng 7', revenue: 9.1, deals: 3, x: 428, y: 84 },
        { month: 'Tháng 8', revenue: 7.8, deals: 2, x: 496, y: 108 },
        { month: 'Tháng 9', revenue: 10.2, deals: 4, x: 564, y: 64 },
        { month: 'Tháng 10', revenue: 8.9, deals: 3, x: 632, y: 88 },
        { month: 'Tháng 11', revenue: 11.5, deals: 4, x: 700, y: 40 },
        { month: 'Tháng 12', revenue: 12.0, deals: 4, x: 768, y: 30 }
    ];

    // Tọa độ vẽ SVG Line Path
    const pathD = "M 20 175 L 88 145 L 156 132 L 224 119 L 292 160 L 360 97 L 428 84 L 496 108 L 564 64 L 632 88 L 700 40 L 768 30";
    const areaD = `${pathD} L 768 210 L 20 210 Z`;

    const handleExportPDF = () => {
        window.print();
    };

    const handleExportReportCSV = () => {
        const headers = [
            { key: 'month', label: 'Thời Gian' },
            { key: 'revenue', label: 'Doanh Số (Triệu USD)' },
            { key: 'deals', label: 'Số Đơn Hàng Thành Công' }
        ];
        exportToCSV(`bao_cao_doanh_so_koenigsegg_${timeRange}.csv`, MONTHLY_TREND, headers);
    };

    return (
        <div className="space-y-8 print:p-0 print:space-y-4">
            {/* Header Controls & Time Range Selector */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-neutral-950/60 p-6 rounded-2xl border border-white/10 backdrop-blur-xl print:bg-transparent print:border-none print:p-0">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl md:text-3xl font-light tracking-wider uppercase text-white">Báo Cáo & Phân Tích Chuyên Sâu</h1>
                        <span className="px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
                            EXECUTIVE BI
                        </span>
                    </div>
                    <p className="text-neutral-400 text-xs md:text-sm mt-1">Báo cáo doanh số dòng siêu xe, phân khúc khách hàng UHNWI và hiệu suất kênh Marketing</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 print:hidden">
                    {/* Time Range Switcher */}
                    <div className="flex items-center bg-neutral-900 border border-white/10 rounded-xl p-1 text-xs">
                        {[
                            { id: '30days', label: '30 Ngày' },
                            { id: 'quarter', label: 'Quý 3/2026' },
                            { id: 'year', label: 'Năm 2026' },
                            { id: 'all', label: 'Tất Cả' }
                        ].map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setTimeRange(t.id)}
                                className={`px-3 py-1.5 rounded-lg transition-all ${
                                    timeRange === t.id 
                                        ? 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-400 border border-yellow-500/30 font-semibold shadow-sm' 
                                        : 'text-neutral-400 hover:text-white'
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    {/* Export CSV Button */}
                    <button 
                        onClick={handleExportReportCSV}
                        className="flex items-center gap-2 px-3.5 py-2.5 bg-neutral-900 border border-white/10 text-neutral-300 hover:text-white hover:bg-white/5 text-xs rounded-xl transition-all cursor-pointer shadow-sm"
                        title="Xuất báo cáo doanh số ra file CSV"
                    >
                        <Download size={15} className="text-yellow-500" />
                        <span>Xuất CSV Doanh Số</span>
                    </button>

                    {/* Export PDF Button */}
                    <button 
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 cursor-pointer"
                    >
                        <Download size={15} />
                        <span>In Báo Cáo PDF</span>
                    </button>
                </div>
            </div>

            {/* Quick KPI Overview Banner */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-neutral-900/60 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                    <span className="text-xs text-neutral-400 block font-medium">Tổng Doanh Thu ({currentSummary.label})</span>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold text-white font-mono">{currentSummary.totalRevenue}</span>
                        <span className="text-xs font-semibold text-emerald-400 flex items-center">
                            <TrendingUp size={12} className="mr-0.5" />
                            {currentSummary.growth}
                        </span>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                    <span className="text-xs text-neutral-400 block font-medium">Số Đơn Hàng Đặt Cọc</span>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold text-yellow-400 font-mono">{currentSummary.totalDeals}</span>
                        <span className="text-xs text-neutral-400">Hợp đồng</span>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                    <span className="text-xs text-neutral-400 block font-medium">Giá Trị Trung Bình / Xe (AOV)</span>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold text-white font-mono">{currentSummary.avgDeal}</span>
                        <span className="text-xs text-neutral-400">/ Đơn</span>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                    <span className="text-xs text-neutral-400 block font-medium">Thị Phần Dòng Xe Top 1</span>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold text-orange-400 font-mono">38.5%</span>
                        <span className="text-xs text-neutral-400">Jesko Absolut</span>
                    </div>
                </div>
            </div>

            {/* Car Models Popularity Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { model: 'Jesko Absolut', share: '38.5%', deals: 12, revenue: '$40.8M', growth: '+22.4%', color: 'from-orange-500/20 to-yellow-500/10', border: 'border-orange-500/30', barColor: 'bg-orange-500' },
                    { model: 'Gemera HV8', share: '29.2%', deals: 9, revenue: '$18.9M', growth: '+15.8%', color: 'from-blue-500/20 to-indigo-500/10', border: 'border-blue-500/30', barColor: 'bg-blue-500' },
                    { model: 'CC850 Edition', share: '19.8%', deals: 6, revenue: '$21.9M', growth: '+18.1%', color: 'from-yellow-500/20 to-amber-500/10', border: 'border-yellow-500/30', barColor: 'bg-yellow-500' },
                    { model: 'Regera (Legacy)', share: '12.5%', deals: 4, revenue: '$8.0M', growth: '+5.2%', color: 'from-neutral-800/80 to-neutral-900/80', border: 'border-white/10', barColor: 'bg-neutral-400' }
                ].map((item, idx) => (
                    <div key={idx} className={`bg-gradient-to-br ${item.color} border ${item.border} rounded-2xl p-5 backdrop-blur-md relative overflow-hidden group hover:border-yellow-500/50 transition-all duration-300 shadow-lg`}>
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">Tỉ Lệ Mua: {item.share}</span>
                            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                                {item.growth}
                            </span>
                        </div>

                        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">{item.model}</h3>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden mb-4">
                            <div className={`${item.barColor} h-full rounded-full`} style={{ width: item.share }}></div>
                        </div>

                        <div className="flex justify-between items-end border-t border-white/5 pt-3">
                            <div>
                                <span className="text-[11px] text-neutral-500 block">Số đơn chốt</span>
                                <span className="text-sm font-semibold text-white">{item.deals} hợp đồng</span>
                            </div>
                            <div className="text-right">
                                <span className="text-[11px] text-neutral-500 block">Doanh thu</span>
                                <span className="text-base font-bold text-emerald-400 font-mono">{item.revenue}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ==================== MONTHLY REVENUE TREND CHART (SVG) ==================== */}
            <div className="bg-neutral-950/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                        <div className="flex items-center gap-2">
                            <LineChart size={18} className="text-yellow-500" />
                            <h3 className="text-base font-semibold uppercase tracking-wider text-white">Xu Hướng Doanh Thu Tăng Trưởng (Năm 2026)</h3>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Biểu diễn biến động doanh thu theo từng tháng (Triệu USD)</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium">
                        <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm shadow-yellow-500/50"></span>
                            <span className="text-neutral-300">Doanh thu ($M)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-orange-500 shadow-sm shadow-orange-500/50"></span>
                            <span className="text-neutral-400">Số đơn đặt cọc</span>
                        </div>
                    </div>
                </div>

                {/* SVG Chart Container */}
                <div className="relative h-64 w-full mt-4">
                    {/* Y-axis Horizontal Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between text-xs text-neutral-600 pointer-events-none">
                        {['$12M', '$9M', '$6M', '$3M', '$0M'].map((val, idx) => (
                            <div key={idx} className="w-full flex items-center border-b border-white/5 h-0">
                                <span className="text-[10px] font-mono text-neutral-500 bg-neutral-950 pr-2 -translate-y-2">{val}</span>
                            </div>
                        ))}
                    </div>

                    {/* Interactive SVG Chart */}
                    <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 800 210" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#d4af37" />
                                <stop offset="50%" stopColor="#ff6600" />
                                <stop offset="100%" stopColor="#eab308" />
                            </linearGradient>

                            <linearGradient id="revenueAreaGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#ff6600" stopOpacity="0.25" />
                                <stop offset="100%" stopColor="#ff6600" stopOpacity="0.0" />
                            </linearGradient>
                        </defs>

                        {/* Area Fill */}
                        <path d={areaD} fill="url(#revenueAreaGradient)" />

                        {/* Line Path */}
                        <path 
                            d={pathD} 
                            fill="none" 
                            stroke="url(#revenueGradient)" 
                            strokeWidth="3" 
                            vectorEffect="non-scaling-stroke"
                            className="drop-shadow-[0_4px_12px_rgba(212,175,55,0.4)]"
                        />

                        {/* Interactive Data Points */}
                        {MONTHLY_TREND.map((pt, idx) => (
                            <g key={idx} className="cursor-pointer group">
                                <circle 
                                    cx={pt.x} 
                                    cy={pt.y} 
                                    r={hoveredPoint === idx ? "6" : "4"} 
                                    fill={hoveredPoint === idx ? "#eab308" : "#0a0a0a"} 
                                    stroke="#d4af37" 
                                    strokeWidth={hoveredPoint === idx ? "3" : "2"}
                                    onMouseEnter={() => setHoveredPoint(idx)}
                                    onMouseLeave={() => setHoveredPoint(null)}
                                    className="transition-all duration-200"
                                />

                                {hoveredPoint === idx && (
                                    <circle 
                                        cx={pt.x} 
                                        cy={pt.y} 
                                        r="12" 
                                        fill="#eab308" 
                                        fillOpacity="0.2" 
                                        className="animate-ping"
                                    />
                                )}
                            </g>
                        ))}
                    </svg>

                    {/* Tooltip Overlay */}
                    {hoveredPoint !== null && (
                        <div 
                            className="absolute z-20 bg-neutral-900 border border-yellow-500/50 rounded-xl p-3 shadow-2xl text-xs pointer-events-none -translate-x-1/2 -translate-y-full mb-3 backdrop-blur-md"
                            style={{ 
                                left: `${(MONTHLY_TREND[hoveredPoint].x / 800) * 100}%`,
                                top: `${(MONTHLY_TREND[hoveredPoint].y / 210) * 100}%`
                            }}
                        >
                            <div className="font-bold text-yellow-400 mb-1">{MONTHLY_TREND[hoveredPoint].month}</div>
                            <div className="flex items-center justify-between gap-4 text-neutral-300">
                                <span>Doanh thu:</span>
                                <span className="font-bold text-white font-mono">${MONTHLY_TREND[hoveredPoint].revenue}M</span>
                            </div>
                            <div className="flex items-center justify-between gap-4 text-neutral-400 mt-0.5">
                                <span>Đơn hàng:</span>
                                <span className="font-semibold text-yellow-500">{MONTHLY_TREND[hoveredPoint].deals} hợp đồng</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* X-axis Labels */}
                <div className="flex justify-between items-center text-xs font-medium text-neutral-400 mt-6 pt-2 border-t border-white/5">
                    {MONTHLY_TREND.map((pt, idx) => (
                        <span 
                            key={idx} 
                            className={`cursor-pointer transition-colors ${hoveredPoint === idx ? 'text-yellow-400 font-bold' : 'hover:text-white'}`}
                            onMouseEnter={() => setHoveredPoint(idx)}
                            onMouseLeave={() => setHoveredPoint(null)}
                        >
                            {pt.month.replace('Tháng ', 'T')}
                        </span>
                    ))}
                </div>
            </div>

            {/* Sales Funnel Breakdown & Marketing Channels Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sales Funnel */}
                <div className="bg-neutral-950/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200 flex items-center gap-2">
                                <PieIcon size={16} className="text-yellow-500" />
                                Phễu Chuyển Đổi Chi Tiết (Sales Funnel)
                            </h3>
                            <p className="text-xs text-neutral-400 mt-0.5">Tỷ lệ chuyển đổi qua 5 bước tiêu chuẩn UHNWI</p>
                        </div>
                        <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                            7.1% Overall Win Rate
                        </span>
                    </div>

                    <div className="space-y-4">
                        {[
                            { stage: '1. Tiếp cận / Website Inquiry', count: '450 Leads', pct: '100%', width: 'w-full', color: 'bg-neutral-600' },
                            { stage: '2. Xác minh khả năng tài chính (UHNW)', count: '180 Leads', pct: '40%', width: 'w-[40%]', color: 'bg-blue-500' },
                            { stage: '3. Tham gia Lái thử & Factory Tour', count: '95 Leads', pct: '21.1%', width: 'w-[21%]', color: 'bg-amber-500' },
                            { stage: '4. Đàm phán Cấu hình (Specification)', count: '48 Leads', pct: '10.6%', width: 'w-[11%]', color: 'bg-orange-500' },
                            { stage: '5. Đặt cọc thành công (Closed Won)', count: '32 Hợp đồng', pct: '7.1%', width: 'w-[7%]', color: 'bg-emerald-500' }
                        ].map((s, i) => (
                            <div key={i} className="space-y-1.5 group">
                                <div className="flex justify-between text-xs">
                                    <span className="text-neutral-300 font-medium group-hover:text-yellow-400 transition-colors">{s.stage}</span>
                                    <span className="text-neutral-400 font-semibold font-mono">{s.count} ({s.pct})</span>
                                </div>
                                <div className="w-full bg-neutral-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/5">
                                    <div className={`${s.color} h-full rounded-full transition-all duration-500 ${s.width}`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Marketing Channels */}
                <div className="bg-neutral-950/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200 flex items-center gap-2">
                                <BarChart3 size={16} className="text-orange-500" />
                                Phân Phối Nguồn Khách Hàng (Marketing Channels)
                            </h3>
                            <p className="text-xs text-neutral-400 mt-0.5">Đóng góp của các kênh truyền thông VIP</p>
                        </div>
                    </div>

                    <div className="space-y-3.5 text-xs">
                        { [
                            { channel: 'Sự kiện Độc quyền VIP (Monaco / Pebble Beach)', share: '42%', leads: 95, color: 'text-yellow-400', badgeBg: 'bg-yellow-500/10 border-yellow-500/20' },
                            { channel: 'Giới thiệu từ Chủ sở hữu cũ (Referral)', share: '30%', leads: 68, color: 'text-emerald-400', badgeBg: 'bg-emerald-500/10 border-emerald-500/20' },
                            { channel: 'Website Koenigsegg Official Inquiry', share: '18%', leads: 40, color: 'text-blue-400', badgeBg: 'bg-blue-500/10 border-blue-500/20' },
                            { channel: 'Đối tác Đại lý Chính hãng (Dealer Network)', share: '10%', leads: 22, color: 'text-neutral-400', badgeBg: 'bg-neutral-800 border-white/10' }
                        ].map((c, idx) => (
                            <div key={idx} className="bg-neutral-900/80 p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all flex items-center justify-between group">
                                <div className="space-y-1">
                                    <span className="text-neutral-200 font-medium group-hover:text-yellow-400 transition-colors block">{c.channel}</span>
                                    <span className="text-neutral-500 text-[11px] block">{c.leads} khách hàng UHNWI đăng ký</span>
                                </div>
                                <span className={`text-base font-bold font-mono px-3 py-1 rounded-lg border ${c.badgeBg} ${c.color}`}>
                                    {c.share}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Ghost Owner Sentiment & Live Feedbacks Feed */}
            <div className="bg-neutral-950/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-base font-semibold uppercase tracking-wider text-white flex items-center gap-2">
                                <MessageSquare size={18} className="text-yellow-500" />
                                Chỉ Số Cảm Nhận Khách Hàng VIP (Ghost Owner Sentiment)
                            </h3>
                            <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                4.96/5.0 CSAT Index
                            </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Đồng bộ chứng ngôn live từ bảng public.reviews trong Neon Serverless Postgres DB</p>
                    </div>

                    <button
                        onClick={loadCrmReviews}
                        className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-white/10 hover:border-yellow-500/40 text-neutral-300 hover:text-yellow-400 text-xs rounded-xl transition-all cursor-pointer"
                    >
                        <RefreshCw size={13} className={loadingCrmReviews ? 'animate-spin text-yellow-500' : ''} />
                        <span>Làm Mới Feed</span>
                    </button>
                </div>

                {loadingCrmReviews ? (
                    <div className="py-8 text-center text-neutral-500 text-xs animate-pulse">
                        Đang nạp phản hồi live từ Neon DB...
                    </div>
                ) : crmReviews.length === 0 ? (
                    <div className="py-6 text-center text-neutral-500 text-xs">
                        Chưa có chứng ngôn nào được ghi nhận.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {crmReviews.slice(0, 4).map((r) => (
                            <div key={r.id} className="bg-neutral-900/60 border border-white/5 hover:border-yellow-500/30 rounded-xl p-4 transition-all">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-xs font-semibold text-white">{r.owner_name}</span>
                                        <ShieldCheck size={13} className="text-emerald-400" />
                                        <span className="text-[10px] text-neutral-400 font-mono">({r.car_model})</span>
                                    </div>
                                    <div className="flex text-yellow-500 gap-0.5">
                                        {[...Array(r.overall_rating || 5)].map((_, i) => (
                                            <Star key={i} size={11} fill="#eab308" />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-neutral-300 text-xs italic line-clamp-2 mb-3">
                                    "{r.comment}"
                                </p>
                                <div className="flex items-center justify-between text-[10px] text-neutral-500 pt-2 border-t border-white/5">
                                    <span className="font-mono text-yellow-400/80">{r.chassis_number}</span>
                                    <span>{r.location}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
