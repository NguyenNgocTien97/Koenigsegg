import React from 'react';

export default function StatCard({ title, value, subtext, subtextValue, subtextLabel, icon: Icon, color = 'yellow' }) {
    const colorClasses = {
        yellow: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
        green: 'text-green-500 bg-green-500/10 border-green-500/20',
        blue: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
        red: 'text-red-500 bg-red-500/10 border-red-500/20',
        orange: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    };

    const activeColor = colorClasses[color] || colorClasses.yellow;

    return (
        <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col justify-between hover:border-white/20 transition-all group">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-neutral-400 text-xs font-semibold uppercase tracking-wider">{title}</h3>
                <div className={`p-2 rounded-lg ${activeColor}`}>
                    <Icon size={18} />
                </div>
            </div>
            
            <div>
                <div className="text-3xl font-light text-white mb-2">{value}</div>
                <div className="flex flex-col gap-1">
                    {subtext && <div className="text-xs text-neutral-500">{subtext}</div>}
                    {subtextValue && subtextLabel && (
                        <div className="flex items-center gap-1.5 text-xs">
                            <span className={`font-semibold ${activeColor.split(' ')[0]}`}>{subtextValue}</span>
                            <span className="text-neutral-400">{subtextLabel}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
