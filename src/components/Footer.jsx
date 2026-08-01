import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Mail, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
        }
    };

    // Ẩn Footer công khai khi ở các trang Quản trị hệ thống (/crm, /admin, /auth)
    if (location.pathname.startsWith('/crm') || location.pathname.startsWith('/admin') || location.pathname === '/auth') {
        return null;
    }

    // Smart Section Scroll Handler
    const handleSectionClick = (sectionId) => {
        if (location.pathname === '/') {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            navigate('/', { state: { scrollTo: sectionId } });
        }
    };

    return (
        <footer className="bg-[#050505] text-white border-t border-yellow-600/20 pt-16 pb-12 relative overflow-hidden">
            {/* Ambient Lighting FX */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-yellow-600/10 blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                
                {/* Section 1: Inner Circle VIP Newsletter */}
                <div className="bg-[#0e0e0e] border border-gray-800 rounded-3xl p-8 md:p-12 mb-16 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-2 text-yellow-500 text-xs font-semibold uppercase tracking-widest mb-2">
                            <Sparkles size={14} className="animate-spin" /> VIP Inner Circle
                        </div>
                        <h3 className="text-2xl md:text-3xl font-light uppercase tracking-wider text-white mb-2">
                            Đăng Ký Nhận Thông Tin Độc Quyền
                        </h3>
                        <p className="text-gray-400 text-sm font-light leading-relaxed">
                            Trở thành thành viên câu lạc bộ VIP để nhận thông báo sớm nhất về các đợt phát hành xe bản giới hạn và sự kiện ra mắt cá nhân hóa từ Koenigsegg.
                        </p>
                    </div>

                    <div className="w-full md:w-auto min-w-[320px]">
                        {!subscribed ? (
                            <form onSubmit={handleSubscribe} className="flex gap-2">
                                <div className="relative flex-1">
                                    <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Nhập email của bạn..."
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-[#181818] border border-gray-800 focus:border-yellow-500 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-6 py-3.5 rounded-xl uppercase tracking-widest text-xs transition-colors flex items-center gap-2 whitespace-nowrap shadow-lg shadow-yellow-600/20"
                                >
                                    <Send size={14} /> Gửi
                                </button>
                            </form>
                        ) : (
                            <div className="bg-yellow-600/10 border border-yellow-500/30 rounded-xl p-4 text-center flex items-center justify-center gap-2 text-yellow-400 text-xs font-semibold uppercase tracking-wider">
                                <CheckCircle2 size={16} /> Quý khách đã đăng ký thành công danh sách VIP!
                            </div>
                        )}
                    </div>
                </div>

                {/* Section 2: 4-Column Navigation Links with Smart Section Scrolling */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-16 border-b border-gray-900 text-xs font-light">
                    
                    {/* Column 1: Dòng Xe & Cấu Hình */}
                    <div>
                        <h4 className="text-yellow-500 font-semibold uppercase tracking-widest mb-4">Dòng Xe & Cấu Hình</h4>
                        <ul className="space-y-2.5 text-gray-400">
                            <li>
                                <button onClick={() => handleSectionClick('megacars')} className="hover:text-white transition-colors text-left cursor-pointer">
                                    Megacars Lineup
                                </button>
                            </li>
                            <li>
                                <button onClick={() => handleSectionClick('bespoke')} className="hover:text-white transition-colors text-left cursor-pointer">
                                    Xưởng Bespoke Atelier
                                </button>
                            </li>
                            <li>
                                <Link to="/booking" className="hover:text-white transition-colors">
                                    Đặt Lịch Xem Xe Trực Tiếp
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 2: Công Nghệ & Di Sản */}
                    <div>
                        <h4 className="text-yellow-500 font-semibold uppercase tracking-widest mb-4">Công Nghệ & Di Sản</h4>
                        <ul className="space-y-2.5 text-gray-400">
                            <li>
                                <button onClick={() => handleSectionClick('engineering')} className="hover:text-white transition-colors text-left cursor-pointer">
                                    Sáng Chế Đột Phá (Patents)
                                </button>
                            </li>
                            <li>
                                <button onClick={() => handleSectionClick('testimonials')} className="hover:text-white transition-colors text-left cursor-pointer">
                                    Chứng Ngôn Chủ Xe VIP
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Mạng Lưới & Concierge */}
                    <div>
                        <h4 className="text-yellow-500 font-semibold uppercase tracking-widest mb-4">Mạng Lưới & Concierge</h4>
                        <ul className="space-y-2.5 text-gray-400">
                            <li>
                                <button onClick={() => handleSectionClick('showrooms')} className="hover:text-white transition-colors text-left cursor-pointer">
                                    Showrooms Toàn Cầu
                                </button>
                            </li>
                            <li>
                                <button onClick={() => handleSectionClick('vip-consultation')} className="hover:text-white transition-colors text-left cursor-pointer">
                                    Đăng Ký Tư Vấn VIP Private
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Quản Trị & Trụ Sở */}
                    <div>
                        <h4 className="text-yellow-500 font-semibold uppercase tracking-widest mb-4">Quản Trị & Trụ Sở</h4>
                        <ul className="space-y-2.5 text-gray-400 mb-4">
                            <li>
                                <Link to="/crm" className="hover:text-white transition-colors">
                                    CEO CRM Management Portal
                                </Link>
                            </li>
                        </ul>
                        <p className="text-gray-400 leading-relaxed mb-3">
                            Koenigsegg Automotive AB<br />
                            Valhall Park, SE-262 96 Ängelholm<br />
                            Sweden
                        </p>
                        <div className="flex items-center gap-1.5 text-green-400 font-medium">
                            <ShieldCheck size={14} /> Official VIP Portal
                        </div>
                    </div>

                </div>

                {/* Section 3: Brand Signature & Bottom Legal Bar */}
                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => handleSectionClick('megacars')}
                            className="w-8 h-8 rounded-full border border-yellow-600/40 flex items-center justify-center text-yellow-500 font-serif font-bold text-xs bg-black hover:scale-110 transition-transform cursor-pointer"
                        >
                            K
                        </button>
                        <span className="uppercase tracking-widest font-light text-gray-400">
                            Koenigsegg VIP Hypercar Experience
                        </span>
                    </div>

                    <div className="text-center md:text-right font-light">
                        <p>© 2026 Koenigsegg Automotive AB. All rights reserved.</p>
                        <div className="flex justify-center md:justify-end gap-4 mt-1 text-[11px] text-gray-600">
                            <a href="#privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                            <span>•</span>
                            <a href="#terms" className="hover:text-gray-400 transition-colors">Terms of Service</a>
                            <span>•</span>
                            <button onClick={() => handleSectionClick('showrooms')} className="hover:text-gray-400 transition-colors cursor-pointer">
                                Global Concierge
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}
