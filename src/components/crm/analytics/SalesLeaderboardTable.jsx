import React from 'react';
import { Award, User, Clock, CheckCircle } from 'lucide-react';
import { salesLeaderboardData } from './mockAnalyticsData';

export default function SalesLeaderboardTable() {
    return (
        <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-emerald-500/30 transition-all flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
                                Team Performance
                            </span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Hiệu Suất Sales Advisor VIP</h3>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Bảng xếp hạng năng lực đàm phán & thời gian phản hồi của chuyên viên</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <Award size={20} />
                    </div>
                </div>

                {/* Sales Advisor List */}
                <div className="space-y-3">
                    {salesLeaderboardData.map((advisor, index) => (
                        <div 
                            key={advisor.id}
                            className="bg-neutral-900/60 border border-white/5 hover:border-white/15 p-3.5 rounded-xl flex items-center justify-between gap-3 text-xs transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-7 h-7 rounded-full bg-neutral-800 border border-white/10 flex items-center justify-center font-bold text-amber-400 text-xs shrink-0 font-mono">
                                    #{index + 1}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-white">{advisor.name}</h4>
                                        <span className={`px-2 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wider ${advisor.badgeColor}`}>
                                            {advisor.badge}
                                        </span>
                                    </div>
                                    <span className="text-[11px] text-neutral-400">{advisor.role}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-right shrink-0">
                                <div>
                                    <span className="text-emerald-400 font-bold font-mono text-sm block">{advisor.totalValue}</span>
                                    <span className="text-[10px] text-neutral-400">{advisor.dealsClosed} deals chốt</span>
                                </div>
                                <div className="hidden sm:block border-l border-white/10 pl-3">
                                    <span className="text-white font-mono font-semibold block">{advisor.winRate}</span>
                                    <span className="text-[10px] text-neutral-400 flex items-center gap-1 justify-end">
                                        <Clock size={10} className="text-yellow-500" /> {advisor.responseTime}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
                <span className="text-emerald-400 font-medium">Toàn đội đạt 100% KPI phản hồi dưới 30 phút</span>
                <span className="text-[11px] text-neutral-500 font-mono">Cập nhật lúc: 21:00 Today</span>
            </div>
        </div>
    );
}
