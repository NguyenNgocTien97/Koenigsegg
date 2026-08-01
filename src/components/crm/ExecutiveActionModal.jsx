import React from 'react';
import { X, CheckCircle, Mail, DollarSign, MessageSquare } from 'lucide-react';

export default function ExecutiveActionModal({ isOpen, onClose, type, dealInfo, onActionComplete }) {
    if (!isOpen || !dealInfo) return null;

    const renderContent = () => {
        switch(type) {
            case 'email':
                return {
                    title: 'Gửi Thư Ngỏ Trực Tiếp Từ CEO',
                    icon: Mail,
                    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                    desc: `Hệ thống sẽ gửi email ngỏ chính thức với chữ ký điện tử của Christian von Koenigsegg tới khách hàng VIP: ${dealInfo.customer}.`,
                    actionText: 'Xác Nhận Gửi Thư CEO'
                };
            case 'discount':
                return {
                    title: 'Duyệt Ưu Đãi & Cấu Hình Bespoke VIP',
                    icon: DollarSign,
                    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                    desc: `Phê duyệt mức chiết khấu 5% kèm gói cá nhân hóa carbon đặc biệt cho mẫu xe ${dealInfo.car} (Trị giá ${dealInfo.value}).`,
                    actionText: 'Phê Duyệt Ngay'
                };
            case 'instruct':
                return {
                    title: 'Chỉ Đạo Trực Tiếp Cho Sales Advisor',
                    icon: MessageSquare,
                    color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
                    desc: `Gửi chỉ đạo ưu tiên từ CEO tới chuyên viên phụ trách: ${dealInfo.salesRep}.`,
                    actionText: 'Gửi Ghi Chú Chỉ Đạo'
                };
            default:
                return null;
        }
    };

    const content = renderContent();
    if (!content) return null;

    const Icon = content.icon;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-neutral-950 border border-white/20 rounded-2xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl backdrop-blur-xl">
                <button 
                    onClick={onClose}
                    className="absolute top-5 right-5 p-1 text-neutral-400 hover:text-white rounded-lg transition-colors"
                >
                    <X size={18} />
                </button>

                <div className="flex items-center gap-3.5 mb-5">
                    <div className={`p-3.5 rounded-xl border ${content.color}`}>
                        <Icon size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-wider">{content.title}</h3>
                        <p className="text-xs text-yellow-500 font-medium mt-0.5">Lệnh điều hành từ Christian von Koenigsegg</p>
                    </div>
                </div>

                <div className="bg-neutral-900/90 border border-white/10 rounded-xl p-4 mb-6 space-y-2.5 text-xs text-neutral-300">
                    <div className="flex justify-between">
                        <span className="text-neutral-500">Khách Hàng VIP:</span>
                        <span className="font-semibold text-white">{dealInfo.customer}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-neutral-500">Dòng Xe Quan Tâm:</span>
                        <span className="font-semibold text-yellow-400">{dealInfo.car}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-neutral-500">Giá Trị Thương Vụ:</span>
                        <span className="font-semibold text-emerald-400 font-mono">{dealInfo.value}</span>
                    </div>
                </div>

                <p className="text-xs md:text-sm text-neutral-300 mb-6 leading-relaxed bg-black/40 p-4 rounded-xl border border-white/5 italic">
                    "{content.desc}"
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 text-xs font-semibold uppercase rounded-xl transition-colors"
                    >
                        Hủy Bỏ
                    </button>
                    <button
                        onClick={() => {
                            if (onActionComplete) {
                                onActionComplete(type);
                            } else {
                                onClose();
                            }
                        }}
                        className="flex-1 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 flex items-center justify-center gap-2"
                    >
                        <CheckCircle size={16} />
                        <span>{content.actionText}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
