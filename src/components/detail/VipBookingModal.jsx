import React, { useState } from 'react';
import { X, Calendar, User, Mail, Phone, MessageSquare, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { createBooking } from '../../core/neonClient';

export default function VipBookingModal({ car, isOpen, onClose }) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [preferredDate, setPreferredDate] = useState('');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    if (!isOpen || !car) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const formattedMessage = `[Yêu cầu tư vấn VIP xe: ${car.model}] - ${message}`;
            await createBooking(fullName, email, phoneNumber, preferredDate, formattedMessage, car.id);
            setSuccess(true);
        } catch (err) {
            console.error('Lỗi gửi thông tin tư vấn VIP:', err);
            alert('Có lỗi xảy ra khi gửi yêu cầu tư vấn VIP. Vui lòng thử lại!');
        } finally {
            setSubmitting(false);
        }
    };

    const handleResetAndClose = () => {
        setSuccess(false);
        setFullName('');
        setEmail('');
        setPhoneNumber('');
        setPreferredDate('');
        setMessage('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
            <div className="relative w-full max-w-xl bg-[#0f0f0f] border border-yellow-600/30 rounded-2xl p-6 md:p-8 text-white shadow-[0_0_50px_rgba(202,138,4,0.15)] overflow-hidden">
                {/* Gold Glow Background FX */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-yellow-600/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none"></div>

                {/* Close Button */}
                <button
                    onClick={handleResetAndClose}
                    className="absolute top-5 right-5 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                    <X size={20} />
                </button>

                {!success ? (
                    <>
                        <div className="flex items-center gap-2 text-yellow-500 uppercase tracking-widest text-xs font-semibold mb-2">
                            <Sparkles size={14} className="animate-spin" /> VIP Private Concierge
                        </div>
                        <h2 className="text-2xl md:text-3xl font-light tracking-wide uppercase mb-1">
                            Đặt Lịch Trải Nghiệm <span className="text-yellow-500 font-normal">{car.model}</span>
                        </h2>
                        <p className="text-gray-400 text-sm mb-6">
                            Quý khách vui lòng cung cấp thông tin liên hệ. Chuyên viên tư vấn VIP của Koenigsegg sẽ liên hệ trực tiếp trong vòng 15 phút.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Họ & Tên Khách Hàng VIP *</label>
                                <div className="relative">
                                    <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Nguyễn Văn A"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="w-full bg-[#181818] border border-gray-800 focus:border-yellow-600 rounded-lg py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Số Điện Thoại *</label>
                                    <div className="relative">
                                        <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="tel"
                                            required
                                            placeholder="+84 90 123 4567"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            className="w-full bg-[#181818] border border-gray-800 focus:border-yellow-600 rounded-lg py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Địa Chỉ Email VIP *</label>
                                    <div className="relative">
                                        <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="email"
                                            required
                                            placeholder="vip@domain.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-[#181818] border border-gray-800 focus:border-yellow-600 rounded-lg py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Ngày Dự Kiến Xem Xe *</label>
                                <div className="relative">
                                    <Calendar size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="date"
                                        required
                                        value={preferredDate}
                                        onChange={(e) => setPreferredDate(e.target.value)}
                                        className="w-full bg-[#181818] border border-gray-800 focus:border-yellow-600 rounded-lg py-3 pl-11 pr-4 text-sm text-white outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Yêu Cầu Đặc Biệt / Tùy Biến (Tùy chọn)</label>
                                <div className="relative">
                                    <MessageSquare size={18} className="absolute left-3.5 top-3 text-gray-500" />
                                    <textarea
                                        rows="3"
                                        placeholder="Ví dụ: Mong muốn tư vấn gói ốp carbon trần xe, trải nghiệm đường đua thử..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="w-full bg-[#181818] border border-gray-800 focus:border-yellow-600 rounded-lg py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-colors resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full mt-2 bg-gradient-to-r from-yellow-600 to-amber-500 hover:from-yellow-500 hover:to-amber-400 text-black font-semibold py-4 rounded-lg uppercase tracking-widest text-sm transition-all shadow-lg shadow-yellow-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {submitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                                        Đang Đồng Bộ Neon DB...
                                    </>
                                ) : (
                                    'Xác Nhận Đặt Lịch Tư Vấn VIP'
                                )}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="py-8 text-center space-y-4">
                        <div className="w-16 h-16 bg-yellow-600/20 text-yellow-500 border border-yellow-500/30 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 size={36} />
                        </div>
                        <h3 className="text-2xl uppercase tracking-wider text-yellow-500 font-light">
                            Yêu Cầu Đặt Lịch Đã Được Ghi Nhận
                        </h3>
                        <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                            Cảm ơn Quý khách <strong className="text-white">{fullName}</strong>. Thông tin tư vấn siêu xe <strong className="text-yellow-500">{car.model}</strong> đã được đồng bộ an toàn tới cơ sở dữ liệu CEO CRM Koenigsegg.
                        </p>

                        <div className="inline-flex items-center gap-2 text-xs text-gray-500 bg-black/40 border border-gray-800 px-4 py-2 rounded-full">
                            <ShieldCheck size={14} className="text-green-400" /> Trạng thái: Chờ xử lý trên Neon DB
                        </div>

                        <div className="pt-4">
                            <button
                                onClick={handleResetAndClose}
                                className="bg-white text-black font-semibold px-8 py-3 rounded-lg uppercase tracking-widest text-xs hover:bg-yellow-500 transition-colors"
                            >
                                Hoàn Tất
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
