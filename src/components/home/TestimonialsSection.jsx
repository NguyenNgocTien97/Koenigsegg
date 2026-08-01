import React, { useState, useEffect } from 'react';
import { Star, ShieldCheck, Quote, Award, Sparkles, Filter, PlusCircle, Zap, Palette } from 'lucide-react';
import { fetchReviews } from '../../core/neonClient';
import VipReviewModal from '../detail/VipReviewModal';

const FILTER_TABS = [
    { id: 'ALL', label: 'Tất Cả Mẫu Xe' },
    { id: 'Jesko', label: 'Jesko Series' },
    { id: 'Gemera', label: 'Gemera Hypercar' },
    { id: 'CC850', label: 'CC850 Manual' },
    { id: 'Regera', label: 'Regera KDD' }
];

export default function TestimonialsSection() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('ALL');
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

    const loadReviews = async () => {
        setLoading(true);
        try {
            const data = await fetchReviews(activeFilter);
            setReviews(data);
        } catch (error) {
            console.error('Lỗi nạp đánh giá từ Neon DB:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReviews();
    }, [activeFilter]);

    // Calculate rating metrics
    const totalReviews = reviews.length;
    const avgOverall = totalReviews > 0 
        ? (reviews.reduce((acc, curr) => acc + (curr.overall_rating || 5), 0) / totalReviews).toFixed(2)
        : '5.00';
    
    const avgPerformance = totalReviews > 0
        ? (reviews.reduce((acc, curr) => acc + (curr.performance_rating || 5), 0) / totalReviews).toFixed(1)
        : '5.0';

    const avgBespoke = totalReviews > 0
        ? (reviews.reduce((acc, curr) => acc + (curr.bespoke_rating || 5), 0) / totalReviews).toFixed(1)
        : '5.0';

    // Duplicate array for seamless infinite marquee loop
    const displayReviews = reviews.length > 0 ? [...reviews, ...reviews] : [];

    return (
        <section id="testimonials" className="py-24 bg-[#090909] border-t border-gray-900 relative overflow-hidden">
            {/* Ambient Background FX */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 reveal-on-scroll">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-600/10 border border-yellow-600/30 text-yellow-400 text-xs font-semibold uppercase tracking-widest mb-3">
                        <Sparkles size={14} className="animate-spin text-yellow-400" /> Ghost Squadron Club
                    </span>
                    <h2 className="text-3xl md:text-5xl font-light uppercase tracking-[0.2em] text-white gold-shimmer-title mb-4">
                        Chứng Ngôn & Đánh Giá VIP
                    </h2>
                    <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4 shadow-[0_0_12px_#ffd700]"></div>
                    <p className="text-gray-400 text-sm font-light leading-relaxed tracking-wide">
                        Hệ thống đánh giá chính hãng được xác thực qua mã số khung xe Chassis của các nhà sưu tập siêu xe Koenigsegg trên toàn cầu.
                    </p>
                </div>

                {/* Rating Summary Breakdown Card */}
                <div className="bg-[#111] border border-yellow-600/30 rounded-2xl p-6 md:p-8 mb-12 shadow-[0_10px_30px_rgba(202,138,4,0.05)] reveal-on-scroll reveal-delay-100 hyper-card-hover">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                        {/* Overall Big Score */}
                        <div className="text-center md:border-r border-gray-800 md:pr-6">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-1 font-mono gold-shimmer-title">
                                {avgOverall}
                            </div>
                            <div className="flex justify-center gap-1 text-yellow-500 mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="#eab308" className="text-yellow-500" />
                                ))}
                            </div>
                            <p className="text-xs text-gray-400 font-light">
                                Tổng số <span className="text-yellow-400 font-semibold">{totalReviews}</span> chứng ngôn VIP
                            </p>
                        </div>

                        {/* Multi-criteria Breakdown */}
                        <div className="md:col-span-2 space-y-3">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-300 flex items-center gap-1.5">
                                        <Zap size={13} className="text-yellow-500" /> Hiệu Năng Động Cơ V8 & Hộp Số LST
                                    </span>
                                    <span className="text-yellow-400 font-mono font-semibold">{avgPerformance} / 5.0</span>
                                </div>
                                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-yellow-600 to-amber-400 rounded-full" style={{ width: `${(avgPerformance / 5) * 100}%` }}></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-300 flex items-center gap-1.5">
                                        <Palette size={13} className="text-yellow-500" /> Tùy Biến Độc Bản Bespoke Atelier
                                    </span>
                                    <span className="text-yellow-400 font-mono font-semibold">{avgBespoke} / 5.0</span>
                                </div>
                                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-yellow-600 to-amber-400 rounded-full" style={{ width: `${(avgBespoke / 5) * 100}%` }}></div>
                                </div>
                            </div>
                        </div>

                        {/* Add Review Action Button */}
                        <div className="text-center md:text-right">
                            <button
                                onClick={() => setIsReviewModalOpen(true)}
                                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-yellow-500 hover:to-amber-400 text-black font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(202,138,4,0.3)] cursor-pointer"
                            >
                                <PlusCircle size={16} /> Gửi Chứng Ngôn VIP
                            </button>
                        </div>
                    </div>
                </div>

                {/* Model Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-10 reveal-on-scroll reveal-delay-200">
                    {FILTER_TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveFilter(tab.id)}
                            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                                activeFilter === tab.id
                                    ? 'bg-yellow-600/20 border-yellow-500 text-yellow-400 shadow-[0_0_15px_rgba(202,138,4,0.2)]'
                                    : 'bg-black/40 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="py-16 text-center text-gray-500 animate-pulse">
                        <div className="w-8 h-8 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        Đang Nạp Chứng Ngôn Live Từ Neon Postgres...
                    </div>
                ) : (
                    /* Infinite Continuous Marquee (Tự động trượt không ngắt quãng, không nút bấm) */
                    <div className="relative w-full overflow-hidden py-4 group">
                        {/* Gradient Side Masking Overlays */}
                        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#090909] via-[#090909]/80 to-transparent z-20 pointer-events-none" />
                        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#090909] via-[#090909]/80 to-transparent z-20 pointer-events-none" />

                        {/* Continuous Marquee Track */}
                        <div className="animate-marquee-track flex gap-6">
                            {displayReviews.map((item, index) => (
                                <div
                                    key={`${item.id}-${index}`}
                                    className="w-[320px] sm:w-[380px] md:w-[420px] flex-shrink-0 group/card relative bg-[#111111] border border-gray-800/80 hover:border-yellow-600/60 rounded-2xl p-8 flex flex-col justify-between transition-all duration-500 hyper-card-hover"
                                >
                                    {/* Gold Quote Watermark */}
                                    <Quote size={40} className="text-yellow-600/10 absolute top-6 right-6 pointer-events-none group-hover/card:text-yellow-600/20 transition-colors" />

                                    <div>
                                        {/* Rating & Chassis Badge */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex gap-1 text-yellow-500">
                                                {[...Array(item.overall_rating || 5)].map((_, i) => (
                                                    <Star key={i} size={14} fill="#eab308" className="text-yellow-500" />
                                                ))}
                                            </div>
                                            <span className="text-[10px] uppercase tracking-widest font-mono text-yellow-400 bg-yellow-600/10 border border-yellow-600/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                                                <ShieldCheck size={12} className="text-green-400" />
                                                {item.chassis_number || 'Chassis Verified'}
                                            </span>
                                        </div>

                                        {/* Car Model & Sub-ratings */}
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="text-xs font-semibold text-white uppercase tracking-wider bg-white/5 border border-white/10 px-2.5 py-0.5 rounded">
                                                {item.car_model || 'Koenigsegg Hypercar'}
                                            </span>
                                            {item.performance_rating && (
                                                <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                                                    <Zap size={10} className="text-yellow-500" /> V8 {item.performance_rating}/5
                                                </span>
                                            )}
                                        </div>

                                        {/* Quote */}
                                        <p className="text-gray-300 text-sm font-light leading-relaxed mb-8 italic">
                                            "{item.comment}"
                                        </p>
                                    </div>

                                    {/* Author Info */}
                                    <div className="pt-6 border-t border-gray-800/80 flex items-center gap-4">
                                        <img
                                            src={item.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'}
                                            alt={item.owner_name}
                                            className="w-12 h-12 rounded-full object-cover border border-yellow-600/40"
                                        />
                                        <div>
                                            <h4 className="text-sm font-semibold text-white group-hover/card:text-yellow-400 transition-colors flex items-center gap-1.5">
                                                {item.owner_name} <ShieldCheck size={14} className="text-green-400" />
                                            </h4>
                                            <p className="text-xs text-gray-500">{item.owner_title}</p>
                                            <span className="text-[10px] text-gray-600 uppercase tracking-wider">{item.location}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* VIP Review Modal */}
            <VipReviewModal
                isOpen={isReviewModalOpen}
                onClose={() => setIsReviewModalOpen(false)}
                onSuccess={loadReviews}
            />
        </section>
    );
}
