import React, { useState } from 'react';
import { MapPin, Phone, Clock, Globe, ArrowUpRight, Sparkles, Building2 } from 'lucide-react';

const GLOBAL_SHOWROOMS = [
    {
        id: 'sweden',
        region: 'Europe',
        city: 'Ängelholm (Headquarters)',
        country: 'Sweden',
        address: 'Valhall Park, SE-262 96 Ängelholm, Sweden',
        phone: '+46 431 45 86 00',
        type: 'Factory & Global Atelier',
        status: 'Open for VIP Tours'
    },
    {
        id: 'london',
        region: 'Europe',
        city: 'Mayfair, London',
        country: 'United Kingdom',
        address: '56 Brook Street, Mayfair, London W1K 54Y',
        phone: '+44 20 7493 0000',
        type: 'Official Retail Partner',
        status: 'Private Concierge Available'
    },
    {
        id: 'dubai',
        region: 'Middle East',
        city: 'Dubai',
        country: 'United Arab Emirates',
        address: 'Sheikh Zayed Road, Al Quoz 1, Dubai',
        phone: '+971 4 340 0000',
        type: 'Flagship Showroom',
        status: 'Private Viewing Lounge'
    },
    {
        id: 'tokyo',
        region: 'Asia',
        city: 'Minato-ku, Tokyo',
        country: 'Japan',
        address: '3-1-30 Minami-Aoyama, Minato-ku, Tokyo 107-0062',
        phone: '+81 3 5786 0000',
        type: 'Asia-Pacific Concierge',
        status: 'Open Daily by Appointment'
    },
    {
        id: 'beverly-hills',
        region: 'North America',
        city: 'Beverly Hills, CA',
        country: 'United States',
        address: '9372 Wilshire Blvd, Beverly Hills, CA 90212',
        phone: '+1 310 274 0000',
        type: 'North America Atelier',
        status: 'Private Lounge'
    },
    {
        id: 'singapore',
        region: 'Asia',
        city: 'Singapore',
        country: 'Singapore',
        address: '25 Leng Kee Road, Singapore 159097',
        phone: '+65 6475 0000',
        type: 'Southeast Asia Hub',
        status: 'By Appointment Only'
    }
];

export default function ShowroomsSection() {
    const [selectedRegion, setSelectedRegion] = useState('All');

    const regions = ['All', 'Europe', 'North America', 'Middle East', 'Asia'];

    const filteredShowrooms = selectedRegion === 'All' 
        ? GLOBAL_SHOWROOMS 
        : GLOBAL_SHOWROOMS.filter(s => s.region === selectedRegion);

    return (
        <section id="showrooms" className="py-24 bg-black border-t border-gray-900 relative overflow-hidden">
            {/* Background Ambient Radial Glow */}
            <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12 reveal-on-scroll">
                    <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500 flex items-center justify-center gap-1 mb-2">
                        <Globe size={14} /> Global Concierge Network
                    </span>
                    <h2 className="text-3xl md:text-5xl font-light uppercase tracking-[0.2em] text-white gold-shimmer-title mb-4">
                        Showrooms & Atelier Toàn Cầu
                    </h2>
                    <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4 shadow-[0_0_12px_#ffd700]"></div>
                    <p className="text-gray-400 text-sm font-light leading-relaxed tracking-wide">
                        Hệ thống đại lý ủy quyền và trung tâm chăm sóc khách hàng cá nhân hóa độc quyền tại các thành phố trung tâm thế giới.
                    </p>
                </div>

                {/* Region Selector Tabs */}
                <div className="flex justify-center gap-2 mb-12 overflow-x-auto pb-2 scrollbar-none reveal-on-scroll reveal-delay-100">
                    {regions.map((reg) => (
                        <button
                            key={reg}
                            onClick={() => setSelectedRegion(reg)}
                            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${selectedRegion === reg ? 'bg-yellow-600 text-black shadow-lg shadow-yellow-600/20' : 'bg-[#141414] text-gray-400 hover:text-white border border-gray-800'}`}
                        >
                            {reg === 'All' ? 'Tất Cả Khu Vực' : reg}
                        </button>
                    ))}
                </div>

                {/* Showrooms Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredShowrooms.map((item, index) => (
                        <div
                            key={item.id}
                            className={`group relative bg-[#0e0e0e] border border-gray-800/80 hover:border-yellow-600/50 rounded-2xl p-6 transition-all duration-500 hyper-card-hover flex flex-col justify-between reveal-on-scroll reveal-delay-${(index % 3 + 1) * 100}`}
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-[10px] uppercase font-semibold tracking-widest text-yellow-500 bg-yellow-600/10 border border-yellow-600/20 px-3 py-1 rounded-full">
                                        {item.type}
                                    </span>
                                    <span className="text-[10px] text-green-400 flex items-center gap-1 font-mono">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                        {item.status}
                                    </span>
                                </div>

                                <h3 className="text-xl font-light uppercase tracking-wider text-white group-hover:text-yellow-400 transition-colors mb-2">
                                    {item.city}
                                </h3>

                                <div className="space-y-2 text-xs text-gray-400 font-light mb-6">
                                    <div className="flex items-start gap-2">
                                        <MapPin size={14} className="text-gray-500 shrink-0 mt-0.5" />
                                        <span>{item.address}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} className="text-gray-500 shrink-0" />
                                        <span className="font-mono text-gray-300">{item.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                                <a
                                    href="#vip-consultation"
                                    className="text-xs uppercase tracking-widest text-yellow-500 font-semibold hover:text-yellow-400 flex items-center gap-1 transition-colors"
                                >
                                    Đặt Lịch Hẹn Xem Xe <ArrowUpRight size={14} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
