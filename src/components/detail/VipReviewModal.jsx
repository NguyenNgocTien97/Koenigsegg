import React, { useState } from 'react';
import { X, Star, ShieldCheck, Sparkles, CheckCircle2, Award, Zap, Palette } from 'lucide-react';
import { createReview } from '../../core/neonClient';

const MEGACAR_MODELS = [
    'Jesko Attack',
    'Jesko Absolut',
    'Gemera HV8',
    'Gemera TFG',
    'CC850 Manual',
    'Regera Ghost',
    'Agera RS',
    'One:1 Megacar'
];

export default function VipReviewModal({ isOpen, onClose, onSuccess, defaultCarModel = 'Jesko Attack' }) {
    const [ownerName, setOwnerName] = useState('');
    const [ownerTitle, setOwnerTitle] = useState('Collector & Entrepreneur');
    const [location, setLocation] = useState('');
    const [carModel, setCarModel] = useState(defaultCarModel);
    const [chassisNumber, setChassisNumber] = useState('');
    const [comment, setComment] = useState('');
    const [overallRating, setOverallRating] = useState(5);
    const [performanceRating, setPerformanceRating] = useState(5);
    const [bespokeRating, setBespokeRating] = useState(5);
    const [avatarUrl, setAvatarUrl] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!ownerName.trim() || !comment.trim() || !chassisNumber.trim()) {
            alert('Vui lòng điền đầy đủ Tên chủ xe, Mã số Chassis và Nội dung nhận xét!');
            return;
        }

        setSubmitting(true);
        try {
            const formattedChassis = chassisNumber.startsWith('Chassis #') 
                ? chassisNumber 
                : `Chassis #${chassisNumber.replace('#', '')}`;

            await createReview({
                carModel,
                ownerName,
                ownerTitle: ownerTitle || 'VIP Owner',
                location: location || 'Global Collector',
                chassisNumber: formattedChassis,
                comment,
                overallRating,
                performanceRating,
                bespokeRating,
                avatarUrl: avatarUrl.trim() || undefined
            });

            setSuccess(true);
            if (onSuccess) onSuccess();
        } catch (err) {
            console.error('Lỗi khi gửi nhận xét VIP:', err);
            alert('Không thể lưu nhận xét VIP vào cơ sở dữ liệu. Vui lòng thử lại!');
        } finally {
            setSubmitting(false);
        }
    };

    const handleResetAndClose = () => {
        setSuccess(false);
        setOwnerName('');
        setLocation('');
        setChassisNumber('');
        setComment('');
        setAvatarUrl('');
        setOverallRating(5);
        setPerformanceRating(5);
        setBespokeRating(5);
        onClose();
    };

    const RenderStarSelector = ({ label, icon: Icon, value, onChange }) => (
        <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-xl p-3">
            <span className="text-xs text-gray-300 font-medium flex items-center gap-2">
                <Icon size={14} className="text-yellow-500" /> {label}
            </span>
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        type="button"
                        key={star}
                        onClick={() => onChange(star)}
                        className="p-1 hover:scale-125 transition-transform cursor-pointer"
                    >
                        <Star
                            size={16}
                            fill={star <= value ? '#eab308' : 'none'}
                            className={star <= value ? 'text-yellow-500' : 'text-gray-600'}
                        />
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
            <div className="relative w-full max-w-2xl bg-[#0f0f0f] border border-yellow-600/30 rounded-2xl p-6 md:p-8 text-white shadow-[0_0_50px_rgba(202,138,4,0.2)] overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar">
                {/* Ambient Background Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-yellow-600/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none"></div>

                {/* Close Button */}
                <button
                    onClick={handleResetAndClose}
                    className="absolute top-5 right-5 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                    <X size={20} />
                </button>

                {!success ? (
                    <>
                        <div className="flex items-center gap-2 text-yellow-500 uppercase tracking-widest text-xs font-semibold mb-2">
                            <Sparkles size={14} className="animate-spin" /> Ghost Squadron Owner Verification
                        </div>
                        <h3 className="text-2xl font-light uppercase tracking-wider text-white mb-2 gold-shimmer-title">
                            Gửi Chứng Ngôn & Đánh Giá VIP
                        </h3>
                        <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">
                            Đóng góp trải nghiệm thực tế từ chủ sở hữu siêu xe Koenigsegg vào Hall of Fame chính hãng toàn cầu.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Line 1: Owner Name & Title */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                                        Họ & Tên Chủ Xe VIP <span className="text-yellow-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Ví dụ: Lord Alexander V."
                                        value={ownerName}
                                        onChange={(e) => setOwnerName(e.target.value)}
                                        className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-600/80 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                                        Danh Xưng / Chức Danh VIP
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Ví dụ: Collector & Tech Founder"
                                        value={ownerTitle}
                                        onChange={(e) => setOwnerTitle(e.target.value)}
                                        className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-600/80 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Line 2: Megacar Model & Chassis Number */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                                        Dòng Mẫu Siêu Xe Owned <span className="text-yellow-500">*</span>
                                    </label>
                                    <select
                                        value={carModel}
                                        onChange={(e) => setCarModel(e.target.value)}
                                        className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-600/80 transition-colors"
                                    >
                                        {MEGACAR_MODELS.map((model) => (
                                            <option key={model} value={model} className="bg-[#111] text-white">
                                                {model}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1 flex items-center justify-between">
                                        <span>Mã Số Khung Chassis <span className="text-yellow-500">*</span></span>
                                        <span className="text-[9px] text-green-400 flex items-center gap-0.5">
                                            <ShieldCheck size={10} /> Live Verification
                                        </span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Ví dụ: Chassis #7350"
                                        value={chassisNumber}
                                        onChange={(e) => setChassisNumber(e.target.value)}
                                        className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-yellow-400 font-mono focus:outline-none focus:border-yellow-600/80 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Line 3: Location & Avatar URL */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                                        Quốc Gia / Thành Phố
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Ví dụ: Geneva, Switzerland"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-600/80 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                                        URL Ảnh Đại Diện (Không bắt buộc)
                                    </label>
                                    <input
                                        type="url"
                                        placeholder="https://..."
                                        value={avatarUrl}
                                        onChange={(e) => setAvatarUrl(e.target.value)}
                                        className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-600/80 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Rating Multi-Criteria Selectors */}
                            <div className="pt-2">
                                <label className="block text-[11px] uppercase tracking-widest text-yellow-500 font-semibold mb-2">
                                    Thang Đánh Giá Tiêu Chí Siêu Xe (Multi-Criteria Score)
                                </label>
                                <div className="space-y-2">
                                    <RenderStarSelector
                                        label="Điểm Đánh Giá Tổng Quan (Overall Score)"
                                        icon={Award}
                                        value={overallRating}
                                        onChange={setOverallRating}
                                    />
                                    <RenderStarSelector
                                        label="Hiệu Năng V8 Twin-Turbo & Hộp Số LST"
                                        icon={Zap}
                                        value={performanceRating}
                                        onChange={setPerformanceRating}
                                    />
                                    <RenderStarSelector
                                        label="Độ Hoàn Thiện & Tùy Biến Bespoke"
                                        icon={Palette}
                                        value={bespokeRating}
                                        onChange={setBespokeRating}
                                    />
                                </div>
                            </div>

                            {/* Comment */}
                            <div>
                                <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                                    Nội Dung Trải Nghiệm & Cảm Nhận <span className="text-yellow-500">*</span>
                                </label>
                                <textarea
                                    required
                                    rows={3}
                                    placeholder="Chia sẻ trải nghiệm vận hành siêu xe, cảm giác lái, chất lượng dịch vụ Bespoke Atelier..."
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    className="w-full bg-black/60 border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-yellow-600/80 transition-colors resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-3">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 hover:from-yellow-500 hover:to-amber-400 text-black font-semibold uppercase tracking-widest text-xs py-3.5 rounded-xl transition-all duration-300 transform hover:scale-[1.01] shadow-[0_0_25px_rgba(202,138,4,0.3)] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    {submitting ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                                            Đang Lưu Nhận Xét VIP Vào Neon DB...
                                        </>
                                    ) : (
                                        <>
                                            <ShieldCheck size={16} /> Gửi Chứng Ngôn & Xác Thực Số Chassis
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="py-8 text-center animate-fade-in">
                        <div className="w-16 h-16 bg-yellow-600/20 border border-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-400">
                            <CheckCircle2 size={36} />
                        </div>
                        <h4 className="text-2xl font-light uppercase tracking-wider text-white mb-2 gold-shimmer-title">
                            Xác Thực Chứng Ngôn Thành Công!
                        </h4>
                        <p className="text-sm text-gray-300 font-light max-w-md mx-auto mb-6">
                            Cảm ơn quý khách đã đóng góp đánh giá số khung xe <span className="text-yellow-400 font-mono font-semibold">{chassisNumber}</span>. Nhận xét đã được cập nhật trực tiếp vào Ghost Squadron Hall of Fame.
                        </p>
                        <button
                            onClick={handleResetAndClose}
                            className="bg-yellow-600/20 border border-yellow-600/50 hover:bg-yellow-600 hover:text-black text-yellow-400 font-semibold uppercase tracking-widest text-xs px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                        >
                            Đóng Cửa Sổ
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
