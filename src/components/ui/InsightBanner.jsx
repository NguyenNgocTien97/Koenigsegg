import React from 'react';
import { Sparkles, Activity, Target, TrendingUp } from 'lucide-react';

export default function InsightBanner() {
    return (
        <div className="relative overflow-hidden rounded-xl bg-neutral-900 border border-white/10 p-6 mb-8">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-br from-neutral-800 to-neutral-900 rounded border border-white/5 shadow-inner">
                        <Sparkles size={20} className="text-orange-400" />
                    </div>
                    <div>
                        <h2 className="text-lg font-medium text-white tracking-wide">Phân Tích Vận Hành & Nhu Cầu Thị Trường</h2>
                        <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1">
                            <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold tracking-wider">GEMINI AI INSIGHTS</span>
                            <span>Phân tích hành vi, chất lượng phễu & khuyến nghị vận hành</span>
                        </div>
                    </div>
                    
                    <div className="ml-auto">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-neutral-300 transition-colors">
                            <Sparkles size={14} />
                            <span>Cập nhật phân tích</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/40 border border-white/5 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-orange-400 mb-2">
                            <Activity size={16} />
                            <h4 className="text-sm font-medium">Hiệu Suất Phễu Chuyển Đổi</h4>
                        </div>
                        <p className="text-sm text-neutral-400 leading-relaxed">
                            Chưa có đủ dữ liệu Lead trong khoảng thời gian đã chọn để phân tích sâu. Cần thu thập thêm để đánh giá phễu.
                        </p>
                    </div>

                    <div className="bg-black/40 border border-white/5 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-yellow-500 mb-2">
                            <Target size={16} />
                            <h4 className="text-sm font-medium">Chất Lượng Lead & Chăm Sóc</h4>
                        </div>
                        <p className="text-sm text-neutral-400 leading-relaxed">
                            Vui lòng thay đổi khoảng thời gian hoặc bỏ lọc để xem chi tiết tình hình chăm sóc khách hàng.
                        </p>
                    </div>

                    <div className="bg-black/40 border border-white/5 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-blue-400 mb-2">
                            <TrendingUp size={16} />
                            <h4 className="text-sm font-medium">Xu Hướng Nhu Cầu & Phân Khúc</h4>
                        </div>
                        <p className="text-sm text-neutral-400 leading-relaxed">
                            Không có thông tin về thị trường trong chu kỳ hiện tại. AI chưa thể đưa ra dự báo chính xác.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
