import React, { useEffect } from 'react';
import { Crown, Sparkles, X, BellCheck, Calendar, ArrowRight } from 'lucide-react';

/**
 * Ultra-Luxury Gold Toast Component for Koenigsegg CRM
 * @param {Object} props
 * @param {boolean} props.show
 * @param {string} props.title
 * @param {string} props.message
 * @param {string} [props.time]
 * @param {Function} props.onClose
 * @param {Function} [props.onAction]
 */
export default function GoldToast({ show, title, message, time, onClose, onAction }) {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                if (onClose) onClose();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    if (!show) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce-in max-w-md w-full">
            <div className="relative overflow-hidden rounded-2xl bg-neutral-950 border border-yellow-500/40 p-4 shadow-[0_10px_30px_rgba(197,160,89,0.25)] backdrop-blur-xl">
                {/* Gold Glow Top Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-yellow-600 via-yellow-300 to-amber-600"></div>

                <div className="flex items-start gap-3.5">
                    {/* Crown Avatar Icon */}
                    <div className="relative flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-yellow-500/20 to-amber-600/20 border border-yellow-500/30 flex items-center justify-center text-yellow-400 shadow-inner">
                        <Crown size={20} className="animate-pulse" />
                        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-yellow-400 animate-ping"></span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 pr-2">
                        <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-400 flex items-center gap-1.5 truncate">
                                <span>{title || 'VIP LEAD MỚI ĐĂNG KÝ'}</span>
                                <Sparkles size={12} className="text-yellow-300 flex-shrink-0" />
                            </h4>
                            {time && (
                                <span className="text-[10px] font-mono text-neutral-500 flex-shrink-0">
                                    {time}
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-neutral-200 leading-relaxed font-light line-clamp-2">
                            {message}
                        </p>

                        {onAction && (
                            <button
                                onClick={onAction}
                                className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-yellow-400 hover:text-yellow-300 hover:underline transition-colors uppercase tracking-wider cursor-pointer"
                            >
                                <span>Xem Chi Tiết Lead</span>
                                <ArrowRight size={12} />
                            </button>
                        )}
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="text-neutral-500 hover:text-white p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer flex-shrink-0"
                        title="Đóng thông báo"
                    >
                        <X size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
