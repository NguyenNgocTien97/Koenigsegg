import React from 'react';
import { Filter, AlertCircle, PieChart, ArrowDown } from 'lucide-react';
import { funnelStepsData, lostReasonsData } from './mockAnalyticsData';

export default function DealFunnelMetrics() {
    return (
        <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-purple-500/30 transition-all flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 text-[10px] font-bold uppercase tracking-wider border border-purple-500/20">
                                Conversion & Risk Analysis
                            </span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Phân Tích Phễu & Lý Do Rớt Deal</h3>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Đánh giá các giai đoạn chuyển đổi khách hàng & nguyên nhân hủy thương lượng</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        <Filter size={20} />
                    </div>
                </div>

                {/* Conversion Funnel Horizontal Bars */}
                <div className="space-y-3 mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Phễu Đàm Phán (Funnel Progression)</h4>
                    {funnelStepsData.map((step, idx) => (
                        <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-neutral-300">{step.step}</span>
                                <span className="font-mono text-white font-semibold">{step.count} ({step.percent}%)</span>
                            </div>
                            <div className="w-full bg-neutral-900 h-2.5 rounded-full overflow-hidden border border-white/5">
                                <div 
                                    className={`h-full ${step.color} rounded-full transition-all duration-300`} 
                                    style={{ width: `${step.percent}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Top Lost Deal Reasons */}
                <div className="space-y-2.5 pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                            <AlertCircle size={14} className="text-red-400" /> Top Nguyên Nhân Rớt Deal
                        </h4>
                        <span className="text-[11px] text-neutral-500 font-mono">193 Leads Hủy</span>
                    </div>

                    {lostReasonsData.map((item, index) => (
                        <div 
                            key={index}
                            className="bg-neutral-900/50 p-2.5 rounded-xl border border-white/5 flex items-center justify-between text-xs"
                        >
                            <span className="text-neutral-300 text-xs truncate max-w-[70%]">{item.reason}</span>
                            <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold font-mono shrink-0 ${item.badgeColor}`}>
                                {item.percent}% ({item.count} deals)
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-neutral-400 flex items-center justify-between font-mono">
                <span>Tỷ lệ chuyển đổi chung: 14.2%</span>
                <span className="text-purple-400">Bottleneck: Giai đoạn 2 &rarr; 3</span>
            </div>
        </div>
    );
}
