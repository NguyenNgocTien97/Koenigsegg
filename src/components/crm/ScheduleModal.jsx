import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, User, CheckCircle, Video, Star, ShieldCheck } from 'lucide-react';

export default function ScheduleModal({ isOpen, onClose }) {
    const [filter, setFilter] = useState('all');

    if (!isOpen) return null;

    const events = [
        {
            id: 1,
            time: '10:00 AM • Hôm nay',
            type: 'factory',
            location: 'Ängelholm Factory (Thụy Điển)',
            title: 'Đoàn Tỷ Phú Monaco (Jesko Custom)',
            desc: 'Dẫn đoàn xem dây chuyền lắp ráp động cơ V8 1600hp và chốt option sợi carbon Bare Carbon.',
            badge: 'Ưu tiên cao',
            badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
            icon: MapPin
        },
        {
            id: 2,
            time: '03:30 PM • Hôm nay',
            type: 'online',
            location: 'Online Video Call (Dubai / Ängelholm)',
            title: 'Thương Lượng Hợp Đồng CC850 (Dubai)',
            desc: 'Họp duyệt bản thảo hợp đồng $3.65M với Dr. Henrik Lindqvist & Luật sư độc quyền.',
            badge: 'Sắp diễn ra',
            badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
            icon: Video
        },
        {
            id: 3,
            time: '09:00 AM • Ngày mai',
            type: 'vip',
            location: 'Koenigsegg VIP Lounge',
            title: 'Ăn Sáng Cùng Nhà Báo Siêu Xe TopGear',
            desc: 'Phỏng vấn độc quyền với Tổng biên tập TopGear về công nghệ động cơ Dark Matter & Hộp số LST.',
            badge: 'Đã xác nhận',
            badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
            icon: Star
        },
        {
            id: 4,
            time: '02:00 PM • Ngày mai',
            type: 'factory',
            location: 'Đường băng thử xe Factory Runway Track',
            title: 'Chạy Thử Xe Jesko Absolut Cùng Khách VIP Hoàng Hoàng',
            desc: 'Trực tiếp CEO đồng hành kiểm tra gia tốc 0-400-0 km/h và bàn giao bản phối cá nhân hóa.',
            badge: 'Trực tiếp CEO',
            badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
            icon: ShieldCheck
        },
        {
            id: 5,
            time: '10:00 AM • Thứ Sáu',
            type: 'internal',
            location: 'Phòng Họp Chiến Lược R&D',
            title: 'Họp Ban Giám Đốc Kỹ Thuật Động Cơ Megacar',
            desc: 'Duyệt thiết kế hệ thống khí động học mớii cho phiên bản giới hạn kỷ niệm 30 năm.',
            badge: 'Nội bộ',
            badgeColor: 'bg-neutral-800 text-neutral-300 border-neutral-700',
            icon: User
        },
        {
            id: 6,
            time: '07:30 PM • Thứ Bảy',
            type: 'vip',
            location: 'Grand Hotel Stockholm',
            title: 'Dạ Tiệc Tri Ân Câu Lạc Bộ Chủ Xe Koenigsegg (Owners Club)',
            desc: 'Gặp gỡ 40 nhà sưu tập siêu xe đắt giá nhất thế giới & công bố đặc quyền mua xe sớm năm 2027.',
            badge: 'Sự kiện VIP',
            badgeColor: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
            icon: Star
        }
    ];

    const filteredEvents = events.filter(e => {
        if (filter === 'all') return true;
        return e.type === filter;
    });

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div className="bg-neutral-950 border border-white/20 rounded-2xl max-w-2xl w-full relative shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
                
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex items-center justify-between bg-neutral-900/60">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-500">
                            <Calendar size={20} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white uppercase tracking-wider">Lịch Trình Chi Tiết CEO & Tiếp Khách VIP</h3>
                            <p className="text-xs text-yellow-500/90 font-medium">Lịch làm việc trực tiếp của Christian von Koenigsegg</p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Filter Tabs */}
                <div className="px-6 py-3 border-b border-white/5 bg-black/40 flex items-center gap-2 overflow-x-auto text-xs">
                    {[
                        { id: 'all', label: 'Tất cả lịch trình' },
                        { id: 'factory', label: 'Nhà máy & Đường thử' },
                        { id: 'online', label: 'Họp Online VIP' },
                        { id: 'vip', label: 'Sự kiện VIP / Gala' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setFilter(tab.id)}
                            className={`px-3.5 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                                filter === tab.id 
                                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 shadow-sm' 
                                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Events Scroll Area */}
                <div className="p-6 space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                    {filteredEvents.map((evt) => {
                        const IconComponent = evt.icon;
                        return (
                            <div 
                                key={evt.id}
                                className="bg-neutral-900/70 border border-white/10 hover:border-yellow-500/40 rounded-xl p-4 transition-all duration-200 space-y-2 group"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs text-yellow-400 font-semibold font-mono">
                                        <Clock size={13} />
                                        <span>{evt.time}</span>
                                    </div>
                                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${evt.badgeColor}`}>
                                        {evt.badge}
                                    </span>
                                </div>

                                <h4 className="text-sm font-bold text-white group-hover:text-yellow-400 transition-colors">
                                    {evt.title}
                                </h4>

                                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                                    <IconComponent size={13} className="text-yellow-500 shrink-0" />
                                    <span>{evt.location}</span>
                                </div>

                                <p className="text-xs text-neutral-300 leading-relaxed bg-black/40 p-3 rounded-lg border border-white/5 italic">
                                    "{evt.desc}"
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 bg-neutral-900/60 flex items-center justify-between text-xs text-neutral-400">
                    <span>Tổng cộng: {filteredEvents.length} sự kiện sắp tới</span>
                    <button 
                        onClick={onClose}
                        className="px-5 py-2 bg-neutral-800 hover:bg-neutral-700 border border-white/10 text-white font-semibold rounded-xl transition-colors"
                    >
                        Đóng Màn Hình
                    </button>
                </div>
            </div>
        </div>
    );
}
