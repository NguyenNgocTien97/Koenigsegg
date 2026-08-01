import React from 'react';
import { Globe, Layers, ArrowUpRight } from 'lucide-react';
import { regionalPipelineData } from './mockAnalyticsData';

export default function RegionalPipelineChart() {
    return (
        <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-blue-500/30 transition-all flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">
                                Global Breakdown
                            </span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Phân Bổ Pipeline Theo Thị Trường</h3>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Tổng 32 đàm phán mua siêu xe trị giá $128.5M trên toàn cầu</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        <Globe size={20} />
                    </div>
                </div>

                {/* Multi-segment Segment Bar */}
                <div className="w-full bg-neutral-900 h-3.5 rounded-full overflow-hidden flex p-0.5 border border-white/10 mb-5">
                    {regionalPipelineData.map((item, index) => (
                        <div
                            key={index}
                            className={`h-full ${item.barColor} transition-all hover:opacity-80 relative group`}
                            style={{ width: `${item.percent}%` }}
                            title={`${item.region}: $${item.value}M (${item.percent}%)`}
                        />
                    ))}
                </div>

                {/* Regional Cards Grid */}
                <div className="space-y-3">
                    {regionalPipelineData.map((item, idx) => (
                        <div 
                            key={idx} 
                            className="bg-neutral-900/60 border border-white/5 hover:border-white/15 p-3 rounded-xl flex items-center justify-between text-xs transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                                <div>
                                    <h4 className="font-semibold text-white">{item.region}</h4>
                                    <span className="text-[11px] text-neutral-400">{item.deals} Thương vụ đàm phán</span>
                                </div>
                            </div>
                            <div className="text-right font-mono">
                                <span className="text-sm font-bold text-white block">${item.value}M</span>
                                <span className="text-[11px] text-neutral-400 font-sans">{item.percent}% tổng pipeline</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Insight */}
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
                <span className="flex items-center gap-1 text-amber-400 font-medium">
                    <ArrowUpRight size={13} /> Bắc Mỹ dẫn đầu về quy mô đơn hàng
                </span>
                <span className="text-[11px] text-neutral-500 font-mono">Top Model: Jesko & Gemera</span>
            </div>
        </div>
    );
}
