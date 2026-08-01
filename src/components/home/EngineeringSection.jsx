import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowUpRight, ShieldCheck, Activity, Terminal, CheckCircle2, X, Cpu, Zap, Compass, Shield } from 'lucide-react';
import StickyTabs from '../ui/sticky-section-tabs';

const OFFICIAL_KOENIGSEGG_PATENTS = [
    {
        id: 'lst',
        num: '01',
        patentCode: 'PAT. US10928001B2',
        title: 'LIGHT SPEED TRANSMISSION (LST)',
        tagline: 'In-House 9-Speed Multi-Clutch Transmission with UPOD™',
        heroMetric: '0.00 MS',
        heroLabel: 'TỐC ĐỘ CHUYỂN SỐ TỨC THÌ (SHIFT DELAY)',
        icon: Zap,
        telemetry: [
            { label: 'CẤP SỐ / GEARS', value: '9 FORWARD SPEEDS' },
            { label: 'LY HỢP / CLUTCHES', value: '7 WET MULTI-DISC' },
            { label: 'TRỌNG LƯỢNG / WEIGHT', value: '90 KG' },
            { label: 'CHỊU TẢI / TORQUE', value: '1,500+ NM' }
        ],
        specs: [
            'Công nghệ UPOD™ (Ultimate Power On Demand) cho phép nhảy trực tiếp từ cấp số 7 xuống số 3 mà không qua các số trung gian 6, 5, 4.',
            'Tích hợp 7 ly hợp đĩa ướt nhỏ gọn điều khiển điện tử thay thế cho ly hợp kép DCT cồng kềnh truyền thống.',
            'Trọng lượng tổng thể chỉ 90kg bao gồm dầu nhớt, nhẹ hơn 50% so với các hộp số hiệu năng cao thông thường.'
        ]
    },
    {
        id: 'doors',
        num: '02',
        patentCode: 'PAT. EP1284877B1',
        title: 'DIHEDRAL SYNCHRO-HELIX DOORS',
        tagline: '90° Outward & Upward Synchronized Hinge Mechanics',
        heroMetric: '90° ROTARY',
        heroLabel: 'GÓC MỞ CỬA XOAY NÂNG ĐỘC BẢN',
        icon: Compass,
        telemetry: [
            { label: 'GÓC MỞ / SWEEP', value: '90 DEGREES ROTATION' },
            { label: 'BẢN LỀ / HINGE', value: 'FORGED TITANIUM' },
            { label: 'BẢO VỆ / SENSORS', value: 'ULTRASONIC 360°' },
            { label: 'VẬN HÀNH / SYSTEM', value: 'AUTOSKIN™ HYDRAULICS' }
        ],
        specs: [
            'Cơ chế bản lề Titanium rèn thủ công mở xoay 90 độ vươn ra ngoài và hướng lên trên, giúp tối ưu không gian đỗ xe.',
            'Cho phép khoảng sáng gầm xe ra vào thoải mái ngay cả khi đỗ cạnh chướng ngại vật hoặc vỉa hè cao.',
            'Tích hợp hệ thống cảm biến siêu âm Autoskin™ tự động dừng chuyển động cửa khi phát hiện vật cản gần.'
        ]
    },
    {
        id: 'triplex',
        num: '03',
        patentCode: 'PAT. SE535123C2',
        title: 'TRIPLEX SUSPENSION SYSTEM',
        tagline: 'Transverse Anti-Squat & Aerodynamic Downforce Balancer',
        heroMetric: '100% ANTI-SQUAT',
        heroLabel: 'TRIỆT TIÊU HIỆN TƯỢNG NHẤC ĐẦU XE GIẢM XÓC 3 ĐIỂM',
        icon: Shield,
        telemetry: [
            { label: 'GIẢM XÓC / DAMPERS', value: 'TRIPLEX 3-POINT' },
            { label: 'LÒ XO / SPRINGS', value: 'SWEDISH TITANIUM' },
            { label: 'LỰC ÉP / DOWNFORCE', value: '1,400 KG MAX' },
            { label: 'CÂN BẰNG / ROLL', value: 'ACTIVE STABILIZATION' }
        ],
        specs: [
            'Bổ sung giảm xóc thứ 3 nằm ngang ở trục sau giúp triệt tiêu hoàn toàn hiện tượng nhấc đầu xe khi tăng tốc cực đại 0 - 400 km/h.',
            'Giữ thân xe luôn song song tuyệt đối với mặt đường, tối ưu hiệu suất khí động học ở vận tốc siêu thanh.',
            'Hỗ trợ quản lý lực ép xuống mặt đường (Downforce) lên tới 1,400 kg trên mẫu siêu xe Jesko Attack.'
        ]
    },
    {
        id: 'freevalve',
        num: '04',
        patentCode: 'PAT. US8534246B2',
        title: 'FREEVALVE CAMLESS ENGINE TECH',
        tagline: 'Independent Pneumatic Hydraulic Valve Actuation (PHA)',
        heroMetric: '+30% POWER',
        heroLabel: 'TĂNG CÔNG SUẤT VÀ TỐI ƯU TIÊU HAO NHIÊN LIỆU',
        icon: Cpu,
        telemetry: [
            { label: 'CÔNG SUẤT / POWER', value: '+30% HP INCREASE' },
            { label: 'MÔ-MEN / TORQUE', value: '+45% NM TORQUE' },
            { label: 'TIÊU HAO / FUEL', value: '-20% CONSUMPTION' },
            { label: 'TRỤC CAM / CAMSHAFT', value: '0% (FULLY CAMLESS)' }
        ],
        specs: [
            'Loại bỏ hoàn toàn trục cam cơ học, từng xupap được điều khiển độc lập bằng bộ nén khí thủy lực PHA.',
            'Biến thiên thời gian đóng mở xupap vô cấp cho phép tối ưu hóa chu trình nạp/xả ở mọi dải vòng tua máy.',
            'Áp dụng trên động cơ Gemera TFG 2.0L 3-xi-lanh sản sinh công suất kỷ lục 600 HP & 600 Nm với trọng lượng chỉ 70kg.'
        ]
    }
];

export default function EngineeringSection() {
    const [selectedModalPatent, setSelectedModalPatent] = useState(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedModalPatent(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <section id="engineering" className="bg-black select-none border-t border-gray-900">
            {/* Header Section Title Overview */}
            <div className="py-20 bg-black relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
                            <Terminal size={14} className="text-yellow-500 animate-pulse" /> Koenigsegg Automotive AB // Official In-House Patents
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-light uppercase tracking-[0.2em] text-white gold-shimmer-title mb-4">
                            Sáng Chế Đột Phá Độc Quyền
                        </h2>
                        <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-6 shadow-[0_0_15px_#ffd700]"></div>
                        <p className="text-gray-400 text-sm md:text-base font-light max-w-3xl mx-auto leading-relaxed">
                            Mỗi chiếc siêu xe Koenigsegg là một tập hợp các bằng sáng chế công nghệ lõi độc quyền, tự nghiên cứu & chế tạo thủ công tại nhà máy Ängelholm, Thụy Điển 🇸🇪.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Sticky Section Tabs for 4 Patent Cards */}
            <StickyTabs
                mainNavHeight="4rem"
                rootClassName="bg-black text-white"
                navSpacerClassName="border-b border-yellow-500/20 bg-black/90 backdrop-blur-md"
                sectionClassName="bg-[#070707] border-b border-gray-900"
                headerContentWrapperClassName="border-b border-t border-yellow-500/30 bg-black/95 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.95)]"
                headerContentLayoutClassName="mx-auto max-w-7xl px-6 py-4 sm:px-8"
                titleClassName="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.2em] text-white"
                contentLayoutClassName="mx-auto max-w-7xl px-6 pt-10 pb-20 sm:px-8"
            >
                {OFFICIAL_KOENIGSEGG_PATENTS.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <StickyTabs.Item
                            key={item.id}
                            id={item.id}
                            title={`${item.num}. ${item.title}`}
                            patentCode={item.patentCode}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.15 }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                className="bg-[#0a0a0a] border border-gray-800/90 rounded-3xl p-6 sm:p-10 md:p-12 relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] hyper-card-hover group"
                            >
                                {/* Background Ambient Glow */}
                                <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-yellow-500/20 transition-all duration-500" />

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                                    
                                    {/* Left Specs & Big Metric (7 cols) */}
                                    <div className="lg:col-span-7 space-y-6">
                                        <div className="flex items-center justify-between border-b border-gray-800/80 pb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-3 rounded-2xl bg-yellow-500/10 text-yellow-500 border border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                                                    <IconComponent size={24} />
                                                </div>
                                                <div>
                                                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-0.5">
                                                        PATENT SPECIFICATION ARCHITECTURE
                                                    </span>
                                                    <h4 className="text-xs sm:text-sm font-mono text-yellow-400 uppercase tracking-widest font-semibold">
                                                        {item.tagline}
                                                    </h4>
                                                </div>
                                            </div>
                                            <span className="text-[10px] font-mono text-yellow-500/80 border border-yellow-500/30 px-3 py-1 rounded-lg bg-yellow-500/10 hidden sm:inline-block">
                                                PATENT ARCHITECTURE
                                            </span>
                                        </div>

                                        {/* Big Hero Metric Display */}
                                        <div className="my-6 p-6 rounded-2xl bg-black/80 border border-gray-800/90">
                                            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
                                                {item.heroLabel}
                                            </span>
                                            <h4 className="text-4xl sm:text-6xl md:text-7xl font-bold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-yellow-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.25)]">
                                                {item.heroMetric}
                                            </h4>
                                        </div>

                                        {/* Specs List */}
                                        <div className="space-y-3 pt-2">
                                            {item.specs.map((spec, i) => (
                                                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm font-sans text-gray-300 font-light leading-relaxed">
                                                    <span className="text-[10px] font-mono text-yellow-500 shrink-0 mt-1">[SPEC 0{i + 1}]</span>
                                                    <span>{spec}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                onClick={() => setSelectedModalPatent(item)}
                                                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-yellow-500 hover:text-yellow-400 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 px-5 py-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(234,179,8,0.1)] cursor-pointer"
                                            >
                                                XEM CHỨNG NHẬN BẰNG SÁNG CHẾ <ArrowUpRight size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Right Telemetry Data Grid (5 cols) */}
                                    <div className="lg:col-span-5 bg-black/60 border border-gray-800 rounded-2xl p-6 relative">
                                        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-800">
                                            <Activity size={16} className="text-yellow-500 animate-pulse" />
                                            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                                                FACTORY TELEMETRY READOUT
                                            </span>
                                        </div>

                                        <div className="space-y-4">
                                            {item.telemetry.map((t, idx) => (
                                                <div key={idx} className="bg-[#0b0b0b] border border-gray-800/80 p-4 rounded-xl flex items-center justify-between">
                                                    <span className="text-[10px] font-mono text-gray-500 uppercase">{t.label}</span>
                                                    <span className="text-xs font-mono font-bold text-white tracking-wider">{t.value}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between text-[10px] font-mono text-gray-500">
                                            <span>ÄNGELHOLM FACTORY APPROVED</span>
                                            <span className="text-yellow-500 font-semibold">SWEDEN 🇸🇪</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </StickyTabs.Item>
                    );
                })}
            </StickyTabs>

            {/* Patent Certificate Modal */}
            <AnimatePresence>
                {selectedModalPatent && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedModalPatent(null)}
                            className="fixed inset-0 bg-black/90 backdrop-blur-xl"
                        ></motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 15 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                            className="relative z-10 w-full max-w-2xl bg-[#0d0d0d] border border-yellow-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(234,179,8,0.25)] overflow-hidden"
                        >
                            <button
                                onClick={() => setSelectedModalPatent(null)}
                                className="absolute top-6 right-6 p-2 rounded-full bg-black border border-gray-800 text-gray-400 hover:text-white hover:border-yellow-500 transition-colors cursor-pointer"
                            >
                                <X size={18} />
                            </button>

                            <div className="flex items-center gap-2 mb-2 text-xs font-mono text-yellow-500 uppercase">
                                <ShieldCheck size={16} /> {selectedModalPatent.patentCode} // OFFICIAL FACTORY CERTIFICATE
                            </div>
                            <h3 className="text-2xl font-light uppercase tracking-wider text-white mb-2">
                                {selectedModalPatent.title}
                            </h3>
                            <p className="text-yellow-500/90 text-xs font-mono uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">
                                {selectedModalPatent.tagline}
                            </p>

                            <div className="space-y-3 mb-6">
                                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">ĐẶC TÍNH KỸ THUẬT NỔI BẬT:</h4>
                                {selectedModalPatent.specs.map((sp, idx) => (
                                    <div key={idx} className="flex items-start gap-3 bg-black/60 border border-gray-800 p-3.5 rounded-xl">
                                        <CheckCircle2 size={16} className="text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-xs text-gray-300 font-light leading-relaxed">{sp}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                                <span className="text-[10px] font-mono text-gray-500 uppercase">Koenigsegg Automotive AB © Sweden</span>
                                <button
                                    onClick={() => setSelectedModalPatent(null)}
                                    className="px-5 py-2.5 rounded-xl bg-yellow-500 text-black text-xs font-mono font-semibold uppercase tracking-wider hover:bg-yellow-400 transition-colors cursor-pointer"
                                >
                                    ĐÓNG CỬA SỔ
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
