import React, { useState } from 'react';
import { TrendingUp, Target, DollarSign, Info } from 'lucide-react';
import { monthlyRevenueData } from './mockAnalyticsData';

export default function RevenueTrendChart() {
    const [hoveredPoint, setHoveredPoint] = useState(null);

    // SVG Chart dimensions
    const width = 600;
    const height = 180;
    const paddingX = 40;
    const paddingY = 25;

    const maxVal = 9.0;
    
    const getX = (index) => paddingX + (index * (width - 2 * paddingX)) / (monthlyRevenueData.length - 1);
    const getY = (val) => height - paddingY - ((val / maxVal) * (height - 2 * paddingY));

    // Path generators
    const revenuePoints = monthlyRevenueData.map((d, i) => `${getX(i)},${getY(d.revenue)}`).join(' ');
    const targetPoints = monthlyRevenueData.map((d, i) => `${getX(i)},${getY(d.target)}`).join(' ');

    const areaPath = `M ${getX(0)},${height - paddingY} L ${revenuePoints} L ${getX(monthlyRevenueData.length - 1)},${height - paddingY} Z`;

    return (
        <div className="bg-neutral-950/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-yellow-500/30 transition-all flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-400 text-[10px] font-bold uppercase tracking-wider border border-yellow-500/20">
                                YTD Performance
                            </span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">Xu Hướng Doanh Thu Hàng Tháng</h3>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">So sánh doanh thu thực tế chốt cọc ($M) vs Target từng tháng</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                        <TrendingUp size={20} />
                    </div>
                </div>

                {/* Legend & Stats */}
                <div className="flex items-center justify-between mb-4 text-xs bg-neutral-900/60 p-3 rounded-xl border border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 inline-block shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                            <span className="text-neutral-300 font-medium">Doanh thu chốt</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-3 h-0.5 bg-blue-400/80 border border-dashed border-blue-400 inline-block" />
                            <span className="text-neutral-400">Target</span>
                        </div>
                    </div>
                    <div className="text-right font-mono">
                        <span className="text-neutral-500 mr-2">Đỉnh điểm (T6):</span>
                        <span className="text-amber-400 font-bold">$7.9M</span>
                    </div>
                </div>

                {/* SVG Area Chart */}
                <div className="relative w-full overflow-x-auto">
                    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                            </linearGradient>
                        </defs>

                        {/* Grid lines */}
                        {[2, 4, 6, 8].map((val) => (
                            <line 
                                key={val} 
                                x1={paddingX} 
                                y1={getY(val)} 
                                x2={width - paddingX} 
                                y2={getY(val)} 
                                stroke="rgba(255,255,255,0.05)" 
                                strokeDasharray="3 3" 
                            />
                        ))}

                        {/* Fill Area */}
                        <path d={areaPath} fill="url(#revenueGradient)" />

                        {/* Target Line (Dashed Blue) */}
                        <polyline
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            points={targetPoints}
                            opacity="0.7"
                        />

                        {/* Revenue Line (Gold) */}
                        <polyline
                            fill="none"
                            stroke="#f59e0b"
                            strokeWidth="2.5"
                            points={revenuePoints}
                        />

                        {/* Data Points */}
                        {monthlyRevenueData.map((d, i) => {
                            const cx = getX(i);
                            const cy = getY(d.revenue);
                            const isHovered = hoveredPoint === i;
                            return (
                                <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(i)} onMouseLeave={() => setHoveredPoint(null)}>
                                    <circle
                                        cx={cx}
                                        cy={cy}
                                        r={isHovered ? "6" : "4"}
                                        fill="#fbbf24"
                                        stroke="#171717"
                                        strokeWidth="2"
                                        className="transition-all duration-150"
                                    />
                                    {/* Month Labels */}
                                    <text
                                        x={cx}
                                        y={height - 5}
                                        fill="#a3a3a3"
                                        fontSize="10"
                                        textAnchor="middle"
                                        className="font-mono uppercase"
                                    >
                                        {d.month}
                                    </text>
                                </g>
                            );
                        })}
                    </svg>

                    {/* Tooltip Overlay */}
                    {hoveredPoint !== null && (
                        <div 
                            className="absolute top-2 bg-neutral-900 border border-yellow-500/50 text-white px-3 py-1.5 rounded-lg text-xs shadow-xl pointer-events-none transition-all font-mono"
                            style={{ left: `${(hoveredPoint / (monthlyRevenueData.length - 1)) * 80 + 10}%` }}
                        >
                            <span className="text-yellow-400 font-bold">{monthlyRevenueData[hoveredPoint].month}</span>: Thực tế <span className="text-emerald-400 font-bold">${monthlyRevenueData[hoveredPoint].revenue}M</span> / Target ${monthlyRevenueData[hoveredPoint].target}M
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Summary Bar */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/5 text-xs text-center">
                <div className="bg-neutral-900/40 p-2 rounded-lg border border-white/5">
                    <span className="text-neutral-500 block text-[10px]">Doanh Thu TB/Tháng</span>
                    <span className="font-semibold text-white font-mono">$6.54M</span>
                </div>
                <div className="bg-neutral-900/40 p-2 rounded-lg border border-white/5">
                    <span className="text-neutral-500 block text-[10px]">Tỷ Lệ Đạt Target</span>
                    <span className="font-semibold text-emerald-400 font-mono">102.1%</span>
                </div>
                <div className="bg-neutral-900/40 p-2 rounded-lg border border-white/5">
                    <span className="text-neutral-500 block text-[10px]">Tăng Trưởng MoM</span>
                    <span className="font-semibold text-yellow-400 font-mono">+9.2%</span>
                </div>
            </div>
        </div>
    );
}
