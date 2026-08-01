import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Gauge, Zap, Award, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import StickyTabs from '../ui/sticky-section-tabs';
import { getCarSpecs } from '../../data/carSpecsData';

const FALLBACK_MEGACARS = [
    {
        id: 'jesko-absolut',
        model: 'Jesko Absolut',
        year: 2024,
        engine: '5.0L Twin-Turbo V8 (LST)',
        price: '3,400,000',
        stock: 2,
        image: 'https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/514x550/azure/2023-01/Koenigsegg%20CC850%20-%201.jpg',
        description: 'Mẫu siêu xe nhanh nhất từng được Koenigsegg sản xuất. Thiết kế triệt tiêu Downforce lực cản không khí đạt hệ số cản kỷ lục 0.278 Cd để chinh phục mốc tốc độ tối đa 530+ km/h.',
        specs: {
            hp: '1,600 HP',
            topSpeed: '530+ km/h',
            acceleration: '2.5s (0-100 km/h)',
            transmission: '9-Speed LST (0ms shift)'
        }
    },
    {
        id: 'jesko-attack',
        model: 'Jesko Attack',
        year: 2024,
        engine: '5.0L Twin-Turbo V8',
        price: '3,200,000',
        stock: 1,
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200',
        description: 'Vũ khí đường đua tối thượng trang bị cánh gió đuôi chủ động 3 tầng tạo ra lực ép mặt đường (Downforce) lên tới 1,400 kg ở vận tốc cao.',
        specs: {
            hp: '1,600 HP',
            topSpeed: '480 km/h',
            acceleration: '2.5s (0-100 km/h)',
            transmission: '9-Speed LST + Triplex'
        }
    },
    {
        id: 'gemera-hv8',
        model: 'Gemera HV8',
        year: 2025,
        engine: '5.0L Dark Matter V8 Hybrid',
        price: '2,800,000',
        stock: 3,
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1200',
        description: 'Mega-GT 4 chỗ ngồi đầu tiên trên thế giới sở hữu công suất khủng khiếp 2,300 mã lực kết hợp giữa động cơ V8 và động cơ điện Dark Matter E-motor.',
        specs: {
            hp: '2,300 HP',
            topSpeed: '400 km/h',
            acceleration: '1.9s (0-100 km/h)',
            transmission: 'LSTT Direct All-Wheel Drive'
        }
    },
    {
        id: 'cc850',
        model: 'CC850 Manual',
        year: 2023,
        engine: '5.0L Twin-Turbo V8 ESS',
        price: '3,650,000',
        stock: 1,
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
        description: 'Tác phẩm kỷ niệm 50 năm sinh nhật Christian von Koenigsegg. Trang bị hộp số đòn bẩy ESS cho phép chuyển đổi linh hoạt giữa số tay 6 cấp mở thủ công và số tự động 9 cấp.',
        specs: {
            hp: '1,385 HP',
            topSpeed: '450 km/h',
            acceleration: '2.7s (0-100 km/h)',
            transmission: 'ESS (Manual 6-Speed / Auto 9-Speed)'
        }
    },
    {
        id: 'regera',
        model: 'Regera KDD',
        year: 2022,
        engine: '5.0L V8 Twin-Turbo + 3 E-Motors',
        price: '3,100,000',
        stock: 0,
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
        description: 'Kỷ nguyên siêu xe truyền động trực tiếp Koenigsegg Direct Drive (KDD). Loại bỏ hoàn toàn hộp số truyền thống, đạt mô-men xoắn tức thì 2,000 Nm từ 0 km/h.',
        specs: {
            hp: '1,500+ HP',
            topSpeed: '404 km/h',
            acceleration: '2.8s (0-100 km/h)',
            transmission: 'KDD Direct Drive (0 Gearbox)'
        }
    }
];

export default function MegacarsSection({ cars = [], loading = false }) {
    const navigate = useNavigate();

    // Map cars data or fallback to official models
    const displayCars = (cars && cars.length > 0)
        ? cars.map((c, i) => {
            const specData = getCarSpecs(c.model);
            const firstImg = (c.image_urls && c.image_urls.length > 0) ? c.image_urls[0] : FALLBACK_MEGACARS[i % FALLBACK_MEGACARS.length].image;
            return {
                id: c.id || `car-${i}`,
                model: c.model,
                year: c.year || 2024,
                engine: c.engine || specData.engineType,
                price: c.price ? `$ ${c.price}` : '$ 3,200,000',
                stock: c.stock ?? 1,
                image: firstImg,
                description: c.description || `Exquisite performance and unparalleled craftsmanship. The ${c.model} stands as a testament to hypercar perfection.`,
                specs: {
                    hp: specData.hp || '1,600 HP',
                    topSpeed: specData.topSpeed || '480 km/h',
                    acceleration: specData.acceleration || '2.5s',
                    transmission: specData.transmission || '9-Speed LST'
                }
            };
        })
        : FALLBACK_MEGACARS;

    return (
        <section id="megacars" className="bg-black select-none">
            {/* Megacars Title Header */}
            <div className="py-20 bg-black border-t border-gray-900 text-center relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
                        <Sparkles size={14} className="text-yellow-400 animate-spin" /> Koenigsegg Fleet Registry
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.2em] uppercase text-white gold-shimmer-title mb-4">
                        Megacars Lineup
                    </h2>
                    <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4 shadow-[0_0_15px_#ffd700]" />
                    <p className="text-gray-400 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
                        Danh mục các dòng Megacar độc bản thế giới – Cuộn để xem chi tiết từng tác phẩm siêu xe đỉnh cao.
                    </p>
                </div>
            </div>

            {/* Sticky Section Tabs Applied Directly To Project Cards */}
            <StickyTabs
                mainNavHeight="4rem"
                rootClassName="bg-black text-white"
                navSpacerClassName="border-b border-yellow-500/20 bg-black/90 backdrop-blur-md"
                sectionClassName="bg-[#080808] border-b border-gray-900"
                headerContentWrapperClassName="border-b border-t border-yellow-500/30 bg-black/95 backdrop-blur-xl shadow-2xl"
                headerContentLayoutClassName="mx-auto max-w-7xl px-6 py-4 sm:px-8"
                titleClassName="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.2em] text-white"
                contentLayoutClassName="mx-auto max-w-7xl px-6 py-12 sm:px-8"
            >
                {displayCars.map((car, index) => (
                    <StickyTabs.Item
                        key={car.id}
                        id={`megacar-${car.id}`}
                        title={`PROJECT ${String(index + 1).padStart(2, '0')} // ${car.model.toUpperCase()}`}
                        patentCode={`KOENIGSEGG MEGACAR #${index + 1}`}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.15 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="bg-[#0b0b0b] border border-gray-800/90 hover:border-yellow-500/40 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] transition-all duration-500 hyper-card-hover group"
                        >
                            {/* Ambient Glow */}
                            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-yellow-500/20 transition-all duration-500" />

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                                
                                {/* Car Image Preview (7 cols) */}
                                <div className="lg:col-span-7 relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-gray-800 group/img">
                                    <img
                                        src={car.image}
                                        alt={car.model}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105 filter brightness-95 group-hover/img:brightness-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                                    
                                    {/* Model Badge */}
                                    <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border border-yellow-500/30 px-4 py-1.5 rounded-xl flex items-center gap-2">
                                        <ShieldCheck size={16} className="text-yellow-500" />
                                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                                            {car.model} ({car.year})
                                        </span>
                                    </div>

                                    {/* Price Badge */}
                                    <div className="absolute top-4 right-4 bg-yellow-500 text-black px-4 py-1.5 rounded-xl font-mono font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                                        {car.price}
                                    </div>
                                </div>

                                {/* Car Performance Specs & Info (5 cols) */}
                                <div className="lg:col-span-5 space-y-6">
                                    <div>
                                        <span className="text-[10px] font-mono text-yellow-500 uppercase tracking-widest block mb-1">
                                            SPECIFICATION TELEMETRY // {car.model}
                                        </span>
                                        <h3 className="text-2xl sm:text-3xl font-light uppercase tracking-wider text-white mb-3">
                                            {car.model}
                                        </h3>
                                        <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                                            {car.description}
                                        </p>
                                    </div>

                                    {/* 4 Specs Grid */}
                                    <div className="grid grid-cols-2 gap-3 font-mono">
                                        <div className="bg-black/70 border border-gray-800 p-3 rounded-xl">
                                            <span className="text-[9px] text-gray-500 uppercase block mb-1 flex items-center gap-1">
                                                <Flame size={12} className="text-orange-400" /> Max Power
                                            </span>
                                            <span className="text-white font-bold text-sm">{car.specs.hp}</span>
                                        </div>

                                        <div className="bg-black/70 border border-gray-800 p-3 rounded-xl">
                                            <span className="text-[9px] text-gray-500 uppercase block mb-1 flex items-center gap-1">
                                                <Zap size={12} className="text-yellow-400" /> Top Speed
                                            </span>
                                            <span className="text-yellow-400 font-bold text-sm">{car.specs.topSpeed}</span>
                                        </div>

                                        <div className="bg-black/70 border border-gray-800 p-3 rounded-xl">
                                            <span className="text-[9px] text-gray-500 uppercase block mb-1 flex items-center gap-1">
                                                <Gauge size={12} className="text-emerald-400" /> Acceleration
                                            </span>
                                            <span className="text-white font-bold text-xs">{car.specs.acceleration}</span>
                                        </div>

                                        <div className="bg-black/70 border border-gray-800 p-3 rounded-xl">
                                            <span className="text-[9px] text-gray-500 uppercase block mb-1 flex items-center gap-1">
                                                <Award size={12} className="text-blue-400" /> Transmission
                                            </span>
                                            <span className="text-neutral-300 font-medium text-[11px] truncate block">{car.specs.transmission}</span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-2 flex items-center gap-3">
                                        <button
                                            onClick={() => navigate(`/megacars/${car.id}`)}
                                            className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-500 hover:from-yellow-400 hover:to-amber-400 text-black font-semibold text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(234,179,8,0.25)] cursor-pointer"
                                        >
                                            View Details <ArrowRight size={14} />
                                        </button>
                                        <a
                                            href="#vip-consultation"
                                            className="inline-flex items-center justify-center bg-black hover:bg-neutral-900 border border-yellow-500/40 text-yellow-400 text-xs font-mono uppercase tracking-wider py-3.5 px-4 rounded-xl transition-colors cursor-pointer"
                                        >
                                            Configure Spec
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </StickyTabs.Item>
                ))}
            </StickyTabs>
        </section>
    );
}
