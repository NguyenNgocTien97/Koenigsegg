import React from 'react';

export default function TrendChart() {
    return (
        <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-xl p-6 mt-8">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-300">Xu Hướng Yêu Cầu Mới (Theo Ngày)</h3>
                    <p className="text-xs text-neutral-500 mt-1">Số lượng lượt đăng ký/booking mới theo mốc thời gian</p>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-light text-white">24</div>
                    <p className="text-xs text-neutral-500">Tổng số lượt yêu cầu</p>
                </div>
            </div>

            {/* Mock Chart Area */}
            <div className="relative h-64 w-full mt-4">
                {/* Y-axis grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                    {[4, 3, 2, 1, 0].map(val => (
                        <div key={val} className="w-full flex items-center border-b border-white/5 h-0">
                            <span className="text-[10px] text-neutral-600 -translate-y-2 bg-[#0a0a0a] pr-2">{val}</span>
                        </div>
                    ))}
                </div>

                {/* Chart Line (SVG) */}
                <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#d4af37" />
                            <stop offset="50%" stopColor="#ff6600" />
                            <stop offset="100%" stopColor="#d4af37" />
                        </linearGradient>
                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ff6600" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#ff6600" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    
                    {/* Area fill */}
                    <path 
                        d="M0,90 L10,80 L20,85 L30,60 L40,75 L50,40 L60,50 L70,30 L80,45 L90,20 L100,25 L100,100 L0,100 Z" 
                        fill="url(#areaGradient)" 
                    />
                    
                    {/* Line */}
                    <path 
                        d="M0,90 L10,80 L20,85 L30,60 L40,75 L50,40 L60,50 L70,30 L80,45 L90,20 L100,25" 
                        fill="none" 
                        stroke="url(#lineGradient)" 
                        strokeWidth="2" 
                        vectorEffect="non-scaling-stroke"
                    />

                    {/* Data Points */}
                    {[
                        {x: 0, y: 90}, {x: 10, y: 80}, {x: 20, y: 85}, {x: 30, y: 60}, 
                        {x: 40, y: 75}, {x: 50, y: 40}, {x: 60, y: 50}, {x: 70, y: 30}, 
                        {x: 80, y: 45}, {x: 90, y: 20}, {x: 100, y: 25}
                    ].map((pt, i) => (
                        <circle 
                            key={i} 
                            cx={pt.x} 
                            cy={pt.y} 
                            r="1.5" 
                            fill="#0a0a0a" 
                            stroke="#d4af37" 
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke" 
                        />
                    ))}
                </svg>

                {/* X-axis labels */}
                <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-[10px] text-neutral-600">
                    <span>20/07/2026</span>
                    <span>24/07/2026</span>
                    <span>29/07/2026</span>
                </div>
            </div>
        </div>
    );
}
