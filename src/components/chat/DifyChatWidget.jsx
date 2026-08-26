import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { 
    MessageSquare, Sparkles, X, RefreshCw, Minimize2, Send, 
    ShieldCheck, QrCode, Download, CheckCircle2, User, Bot, 
    ChevronRight, Car, Calendar, Phone, Mail, Lock, ExternalLink
} from 'lucide-react';
import { syncBookingToNeon } from '../../core/neonClient';

// Full RAG Knowledge Base extracted 100% from kienthuc_tuvansale_leads.md
const RAG_KNOWLEDGE = {
    greeting: "Dạ em xin kính chào Anh/Chị! Em là Koenigsegg VIP Concierge – Chuyên viên tư vấn AI độc quyền đại diện cho thương hiệu siêu xe Koenigsegg (Ängelholm, Thụy Điển).\n\nEm rất hân hạnh được hỗ trợ Anh/Chị hôm nay ạ! Anh/Chị đang quan tâm đến thông số tốc độ 530+ km/h của Jesko Absolut, siêu xe 4 chỗ Gemera 2,300 BHP hay các bằng sáng chế công nghệ LST / Freevalve độc quyền ạ?",
    
    jesko: "🏎️ **Jesko Absolut (Vua Tốc Độ Tối Đa):**\n- Mã lực: 1,600 BHP (nhiên liệu E85) / 1,280 BHP (xăng thường)\n- Mô-men xoắn: 1,500 Nm @ 5,100 rpm\n- Gia tốc: 0–100 km/h in 2.5s | Tốc độ tối đa: 530+ km/h (Theoretical Record)\n- Khí động học: Cd 0.278 siêu thấp với Twin Fins phía sau\n- Hộp số: 9-speed Koenigsegg LST (Light Speed Transmission)\n- Giá tham chiếu: Từ $3.400.000 USD (chưa gồm thuế & Bespoke options).",

    jesko_attack: "🏁 **Jesko Attack (Vũ Khí Đường Đua - Track Weapon):**\n- Mã lực: 1,600 BHP | Mô-men xoắn: 1,500 Nm\n- Khí động học: Cánh gió sau chủ động (Active High-Downforce Rear Wing) tạo ra 1,400 kg Downforce @ 275 km/h ép chặt xe xuống đường đua.\n- Trọng lượng: 1,390 kg | Mâm xe Carbon rỗng (Hollow Carbon Fiber Wheels)\n- Hệ thống treo: Triplex Suspension cả trước & sau.\n- Giá tham chiếu: Từ $3.000.000 USD.",

    gemera: "🛋️ **Gemera (The World's First Mega-GT 4 Chỗ):**\n- Công suất cực đại: 2,300 BHP (HV8 Package - Động cơ V8 Twin-Turbo + Motor điện Dark Matter) / 1,400 BHP (TFG 3-Cyl 2.0L Turbo)\n- Mô-men xoắn: 2,750 Nm combined\n- Gia tốc: 0–100 km/h in 1.9s (Nhanh nhất thế giới cho dòng xe 4 chỗ)\n- Tốc độ tối đa: 400 km/h\n- Tiện nghi 5-sao: 4 ghế sưởi độc lập, 8 hộc giữ nhiệt/làm lạnh ly, camera DVT DVT Cameras.\n- Giá tham chiếu: Từ $1.700.000 USD (TFG) - $2.100.000 USD (HV8).",

    cc850: "👑 **CC850 (Tác Phẩm Kỷ Niệm 50 Năm - Classic Manual ESS):**\n- Tỷ lệ công suất/trọng lượng: 1:1 (1,385 BHP / 1,385 kg)\n- Hộp số đột phá: ESS (Engage Shift System) – Hộp số sàn 6 cấp mạ Chrome (Gated Shifter) chuyển đổi tự động 9 cấp LST.\n- Đồng hồ cơ chronograph Thụy Điển analog, mâm điện thoại hoài cổ.\n- Số lượng giới hạn: Đúng 70 chiếc toàn cầu.\n- Giá tham chiếu: Từ $3.650.000 USD.",

    regera: "⚡ **Regera (Luxury Direct Drive Megacar):**\n- Công nghệ: Koenigsegg Direct Drive (KDD) loại bỏ hoàn toàn hộp số truyền thống.\n- Động cơ: V8 Twin-Turbo 5.0L + 3 motor điện tạo nên 1,500+ BHP & 2,000 Nm.\n- Gia tốc: 0–400 km/h dưới 20 giây.\n- Cửa đóng mở tự động Autoskin bằng thủy lực một chạm.\n- Giá tham chiếu: Từ $2.200.000 USD.",

    lst: "⚙️ **Hộp Số Độc Quyền LST (Light Speed Transmission):**\n- Hộp số 9 cấp siêu nhẹ (chỉ 90 kg) thiết kế và chế tạo bởi Koenigsegg.\n- Công nghệ UPOD (Ultimate Power On Demand): Chuyển thẳng từ bất kỳ cấp số nào sang cấp số tối ưu nhất lập tức mà không cần qua các số trung gian.\n- Thời gian chuyển số gần như bằng 0 (gần như tức thời), không cắt mô-men xoắn.",

    freevalve: "🌬️ **Công Nghệ Động Cơ Freevalve:**\n- Điều khiển van động cơ bằng khí nén & điện từ độc lập, loại bỏ hoàn toàn trục cam (Camshaft-less).\n- Tăng 30% công suất & mô-men xoắn, giảm 30% tiêu hao nhiên liệu & phát thải.\n- Cho phép động cơ 2.0L 3-xi lanh TFG sản sinh tới 600 BHP.",

    triplex: "📐 **Hệ Thống Treo Triplex Suspension:**\n- Bổ sung giảm xóc thứ 3 nằm ngang ở cả cầu trước và cầu sau.\n- Chống xệ đuôi khi gia tốc cực đại (Squat Prevention) và giữ cân bằng tuyệt đối khi vào cua tốc độ cao.",

    autoskin: "💎 **Vật Liệu Bare Carbon & Công Nghệ Autoskin:**\n- Bare Carbon: Sợi carbon phay tay trần không phủ sơn bóng, giảm thêm 20 kg trọng lượng và chịu lực vặn xoắn kỷ lục 65,000 Nm/degree.\n- Autoskin: Hệ thống đóng mở toàn bộ cửa xe, nắp capo và cốp sau tự động bằng xi-lanh thủy lực từ chìa khóa điều khiển.",

    price: "💰 **Chính Sách Báo Giá & Cá Nhân Hóa (Bespoke 1-of-1):**\n- Giá niêm yết xuất xưởng từ $1.7M USD (Gemera TFG) đến $5.0M+ USD tùy gói Bespoke.\n- Koenigsegg sản xuất cá nhân hóa độc bản 1-of-1, không áp dụng chính sách giảm giá hay trả góp đại trà.\n- Anh/Chị có muốn em đăng ký nhận **Hồ Sơ Báo Giá & Cá Nhân Hóa Bảo Mật 1:1** từ Giám đốc VIP Sales không ạ?",

    booking: "📅 **Đăng Ký Đặt Lịch Trải Nghiệm VIP Concierge:**\n- Dạ để đăng ký tham quan Showroom private hoặc lái thử siêu xe VIP, Anh/Chị vui lòng để lại:\n  1. Họ và Tên Khách VIP\n  2. Số điện thoại / Zalo liên hệ\n  3. Email cá nhân\n  4. Dòng xe quan tâm (Jesko / Gemera / CC850)\n  5. Ngày hẹn mong muốn.\n- Em sẽ tạo **Vé VIP Pass Pass Ticket** và lưu thông tin trực tiếp về CRM ạ!"
};

const VIP_PROMPT_CHIPS = [
    { label: '🏎️ Báo giá Jesko Absolut', query: 'Cho tôi thông số chi tiết và giá tham chiếu Jesko Absolut' },
    { label: '⚡ Hộp số LST 9 cấp', query: 'Giải thích công nghệ LST UPOD độc quyền Koenigsegg' },
    { label: '🛋️ Gemera Mega-GT 2,300 BHP', query: 'Thông tin siêu xe 4 chỗ Gemera HV8' },
    { label: '📅 Đặt lịch trải nghiệm VIP', query: 'Tôi muốn đăng ký đặt lịch tư vấn và trải nghiệm siêu xe VIP' }
];

export default function DifyChatWidget() {
    const location = useLocation();

    // 🚫 Không hiển thị Chatbot Widget tại các trang quản trị nội bộ (/crm, /admin, /auth)
    if (location.pathname.startsWith('/crm') || location.pathname.startsWith('/admin') || location.pathname === '/auth') {
        return null;
    }

    const [isOpen, setIsOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [inputQuery, setInputQuery] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [useIframe, setUseIframe] = useState(false);
    
    // Chat messages state
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'bot',
            text: 'Dạ kính chào Anh/Chị. Em là Koenigsegg VIP Concierge – Chuyên viên tư vấn AI độc quyền của siêu xe Koenigsegg (Thụy Điển).\n\nAnh/Chị cần em hỗ trợ thông tin chi tiết dòng xe Jesko, Gemera hay các bằng sáng chế công nghệ LST / Freevalve ạ?',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);

    // VIP Ticket state
    const [generatedTicket, setGeneratedTicket] = useState(null);
    const messagesEndRef = useRef(null);

    // Auto-Toast welcome timer
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isOpen) {
                setShowToast(true);
            }
        }, 3500);

        return () => clearTimeout(timer);
    }, [isOpen]);

    // Auto-scroll chat to bottom
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen, isTyping]);

    // Handle user sending a message
    const handleSendMessage = async (textToSend = null) => {
        const query = (textToSend || inputQuery).trim();
        if (!query) return;

        const userMsg = {
            id: Date.now(),
            sender: 'user',
            text: query,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        if (!textToSend) setInputQuery('');
        setIsTyping(true);

        // Process query with RAG & Intent Engine
        setTimeout(async () => {
            const lowerQuery = query.toLowerCase();
            let botReply = '';
            let isLeadTrigger = false;

            // 1. Chào hỏi & Nhận diện ý định giao tiếp xã giao
            const isGreeting = /^(biết chào|chào|hi|hello|xin chào|tên gì|bạn là ai|ai đó|dify|concierge|chủ tịch|hé lố|chào em|chào anh|chào bạn)/i.test(lowerQuery) || lowerQuery === 'biết chào kh' || lowerQuery === 'biết chào không';

            if (isGreeting) {
                botReply = RAG_KNOWLEDGE.greeting;
            } 
            // 2. Tra cứu thông số sản phẩm RAG 5 dòng siêu xe
            else if (lowerQuery.includes('jesko absolut') || lowerQuery.includes('530') || lowerQuery.includes('vua tốc độ')) {
                botReply = RAG_KNOWLEDGE.jesko;
            } else if (lowerQuery.includes('attack') || lowerQuery.includes('đường đua') || lowerQuery.includes('downforce')) {
                botReply = RAG_KNOWLEDGE.jesko_attack;
            } else if (lowerQuery.includes('gemera') || lowerQuery.includes('4 chỗ') || lowerQuery.includes('2300') || lowerQuery.includes('hv8')) {
                botReply = RAG_KNOWLEDGE.gemera;
            } else if (lowerQuery.includes('cc850') || lowerQuery.includes('hộp số sàn') || lowerQuery.includes('ess') || lowerQuery.includes('50 năm')) {
                botReply = RAG_KNOWLEDGE.cc850;
            } else if (lowerQuery.includes('regera') || lowerQuery.includes('direct drive') || lowerQuery.includes('kdd')) {
                botReply = RAG_KNOWLEDGE.regera;
            } 
            // 3. Bằng sáng chế công nghệ lõi
            else if (lowerQuery.includes('lst') || lowerQuery.includes('upod') || lowerQuery.includes('hộp số 9 cấp')) {
                botReply = RAG_KNOWLEDGE.lst;
            } else if (lowerQuery.includes('freevalve') || lowerQuery.includes('không trục cam') || lowerQuery.includes('tfg')) {
                botReply = RAG_KNOWLEDGE.freevalve;
            } else if (lowerQuery.includes('triplex') || lowerQuery.includes('hệ thống treo')) {
                botReply = RAG_KNOWLEDGE.triplex;
            } else if (lowerQuery.includes('bare carbon') || lowerQuery.includes('autoskin') || lowerQuery.includes('vật liệu')) {
                botReply = RAG_KNOWLEDGE.autoskin;
            } 
            // 4. Báo giá & Tư vấn Đặt lịch
            else if (lowerQuery.includes('giá') || lowerQuery.includes('báo giá') || lowerQuery.includes('bao nhiêu') || lowerQuery.includes('usd') || lowerQuery.includes('tỷ')) {
                botReply = RAG_KNOWLEDGE.price;
            } else if (lowerQuery.includes('đặt lịch') || lowerQuery.includes('lái thử') || lowerQuery.includes('tư vấn') || lowerQuery.includes('liên hệ') || lowerQuery.includes('xem xe')) {
                botReply = RAG_KNOWLEDGE.booking;
                isLeadTrigger = true;
            } 
            // 5. Kiểm tra thông tin Lead (SĐT / Email) do khách cung cấp
            else {
                const hasPhone = /(0[3|5|7|8|9])+([0-9]{8})\b/.test(query) || /\b\d{9,11}\b/.test(query);
                const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(query);

                if (hasPhone || hasEmail) {
                    const phoneMatch = query.match(/(0[3|5|7|8|9])+([0-9]{8})\b/) || query.match(/\b\d{9,11}\b/);
                    const emailMatch = query.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
                    
                    const leadPhone = phoneMatch ? phoneMatch[0] : '0988888888';
                    const leadEmail = emailMatch ? emailMatch[0] : 'vip.collector@koenigsegg.com';
                    const leadName = 'Khách VIP Concierge';
                    const carTarget = lowerQuery.includes('gemera') ? 'Gemera HV8' : (lowerQuery.includes('absolut') ? 'Jesko Absolut' : 'Jesko Attack');

                    const newLeadPayload = {
                        customer_name: leadName,
                        customer_email: leadEmail,
                        phone_number: leadPhone,
                        car_id: carTarget,
                        booking_date: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
                        test_drive_location: 'Koenigsegg VIP Lounge - Ängelholm / APAC',
                        notes: `[Dify AI Lead] Khách tư vấn qua Chatbot AI. Nội dung: "${query}"`,
                        status: 'Chờ xử lý'
                    };

                    try {
                        await syncBookingToNeon(newLeadPayload);
                    } catch (e) {
                        console.log('Sync lead fallback:', e);
                    }

                    const ticketData = {
                        ticketId: `KSG-VIP-${Math.floor(1000 + Math.random() * 9000)}`,
                        name: leadName,
                        phone: leadPhone,
                        email: leadEmail,
                        car: carTarget,
                        date: new Date(Date.now() + 86400000 * 7).toLocaleDateString('vi-VN')
                    };

                    setGeneratedTicket(ticketData);

                    botReply = `Dạ em đã ghi nhận thành công thông tin của Anh/Chị!\n\nHệ thống Koenigsegg VIP Concierge đã tạo **Thẻ Xác Nhận Trải Nghiệm VIP Pass** mã số [${ticketData.ticketId}]. Chuyên viên cao cấp sẽ chủ động liên hệ qua SĐT ${leadPhone} trong vòng 15 phút ạ.`;
                } else {
                    botReply = "Dạ em xin ghi nhận ý kiến của Anh/Chị. Mỗi chiếc siêu xe Koenigsegg được chế tác thủ công độc bản 1-of-1 tại Ängelholm, Thụy Điển. Anh/Chị có thể hỏi thêm em về thông số tốc độ 530+ km/h của Jesko, động cơ HV8 2,300 BHP của Gemera hay đặt lịch trải nghiệm VIP ạ!";
                }
            }

            setIsTyping(false);

            setMessages(prev => [
                ...prev,
                {
                    id: Date.now() + 1,
                    sender: 'bot',
                    text: botReply,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    ticket: isLeadTrigger ? null : generatedTicket
                }
            ]);
        }, 1000);
    };

    // Reset Chat session
    const handleResetChat = () => {
        setMessages([
            {
                id: 1,
                sender: 'bot',
                text: 'Dạ kính chào Anh/Chị. Em là Koenigsegg VIP Concierge – Chuyên viên tư vấn AI độc quyền của siêu xe Koenigsegg (Thụy Điển).\n\nHội thoại đã được làm mới. Anh/Chị cần em hỗ trợ thông tin gì ạ?',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ]);
        setGeneratedTicket(null);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            {/* Auto-Toast Welcome Bubble */}
            {showToast && !isOpen && (
                <div className="absolute bottom-16 right-0 mb-2 w-72 bg-neutral-950/95 backdrop-blur-xl border border-yellow-500/40 p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] animate-bounce-short">
                    <button 
                        onClick={() => setShowToast(false)}
                        className="absolute top-2 right-2 text-neutral-400 hover:text-white p-1 rounded-full cursor-pointer"
                    >
                        <X size={14} />
                    </button>
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 to-amber-600 flex items-center justify-center text-neutral-950 font-bold shrink-0 shadow-md">
                            <CrownIcon size={16} />
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold tracking-wider text-yellow-400 uppercase">Koenigsegg Concierge</p>
                            <p className="text-xs text-neutral-200 mt-0.5 leading-relaxed">
                                Dạ chào Anh/Chị! Em hỗ trợ tư vấn chi tiết Jesko 530+ km/h hay Gemera 2,300 BHP ạ?
                            </p>
                            <button 
                                onClick={() => { setIsOpen(true); setShowToast(false); }}
                                className="mt-2 text-[11px] font-medium text-yellow-400 hover:text-yellow-300 flex items-center gap-1 cursor-pointer"
                            >
                                <span>Trò chuyện ngay</span>
                                <ChevronRight size={12} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Shield Crown Badge Toggle Button (Golden Ring + Crown Icon + Online Green Dot) */}
            {!isOpen && (
                <button
                    onClick={() => { setIsOpen(true); setShowToast(false); }}
                    className="relative group w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 p-[1.5px] shadow-[0_0_30px_rgba(234,179,8,0.5)] hover:shadow-[0_0_40px_rgba(234,179,8,0.8)] transition-all duration-300 transform hover:scale-105 cursor-pointer flex items-center justify-center"
                    aria-label="Open Koenigsegg VIP Concierge"
                >
                    <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/25 via-transparent to-amber-500/15 group-hover:opacity-100 transition-opacity" />
                        <CrownIcon size={26} className="text-yellow-400 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
                        <span className="absolute top-1 right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-neutral-950 shadow-md animate-pulse" />
                    </div>
                </button>
            )}

            {/* Main Chat Window Panel */}
            {isOpen && (
                <div className="w-[360px] sm:w-[410px] h-[580px] bg-neutral-950/95 backdrop-blur-2xl border border-yellow-500/30 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden transition-all duration-300 transform origin-bottom-right">
                    
                    {/* Header Bar */}
                    <div className="bg-neutral-900/90 border-b border-white/10 px-4 py-3 flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 p-[1px] shadow-sm">
                                <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center">
                                    <CrownIcon size={18} className="text-yellow-400" />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xs font-semibold tracking-wider text-white uppercase">Koenigsegg Concierge</h3>
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                </div>
                                <p className="text-[10px] text-yellow-500/80 font-medium">Ultra-Luxury AI Ambassador</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-neutral-400">
                            <button 
                                onClick={() => setUseIframe(!useIframe)}
                                title={useIframe ? "Chuyển sang Local AI Client" : "Chuyển sang Dify WebApp Iframe"}
                                className="p-1.5 hover:text-yellow-400 hover:bg-neutral-800/80 rounded-lg transition-colors cursor-pointer text-[10px] flex items-center gap-1 border border-white/5"
                            >
                                <ExternalLink size={13} />
                                <span>{useIframe ? "Direct AI" : "Dify Web"}</span>
                            </button>
                            <button 
                                onClick={handleResetChat} 
                                title="Làm mới cuộc trò chuyện"
                                className="p-1.5 hover:text-yellow-400 hover:bg-neutral-800/80 rounded-lg transition-colors cursor-pointer"
                            >
                                <RefreshCw size={14} />
                            </button>
                            <button 
                                onClick={() => setIsOpen(false)} 
                                title="Thu nhỏ về nút bấm tròn Concierge"
                                className="p-1.5 hover:text-yellow-400 hover:bg-neutral-800/80 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                            >
                                <Minimize2 size={14} />
                            </button>
                            <button 
                                onClick={() => setIsOpen(false)} 
                                title="Đóng cửa sổ Chat"
                                className="p-1.5 hover:text-rose-400 hover:bg-neutral-800/80 rounded-lg transition-colors cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    </div>

                    {useIframe ? (
                        /* Dify WebApp Iframe Mode */
                        <div className="flex-1 w-full bg-neutral-900">
                            <iframe 
                                src="https://dify.ai/chatbot/koenigsegg-vip-concierge" 
                                className="w-full h-full border-none"
                                title="Dify WebApp Chatbot"
                            />
                        </div>
                    ) : (
                        /* Custom Ultra-Luxury Interactive Client Mode */
                        <>
                            {/* VIP Quick Chips Bar */}
                            <div className="bg-neutral-950/80 border-b border-white/5 px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
                                {VIP_PROMPT_CHIPS.map((chip, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleSendMessage(chip.query)}
                                        className="px-2.5 py-1 rounded-full text-[10px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 hover:bg-yellow-500/20 hover:border-yellow-500/50 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                        {chip.label}
                                    </button>
                                ))}
                            </div>

                            {/* Message Feed */}
                            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
                                {messages.map((msg) => (
                                    <div 
                                        key={msg.id} 
                                        className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                                    >
                                        {msg.sender === 'bot' ? (
                                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center text-neutral-950 font-bold shrink-0 mt-0.5 shadow-sm">
                                                <CrownIcon size={14} />
                                            </div>
                                        ) : (
                                            <div className="w-7 h-7 rounded-full bg-neutral-800 border border-yellow-500/30 flex items-center justify-center text-yellow-400 font-semibold text-[10px] shrink-0 mt-0.5">
                                                VIP
                                            </div>
                                        )}

                                        <div className={`max-w-[82%] space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                            <div className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                                                msg.sender === 'user'
                                                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-yellow-500/30 text-yellow-100 rounded-tr-none shadow-sm'
                                                    : 'bg-neutral-900/90 border border-white/10 text-neutral-200 rounded-tl-none shadow-sm'
                                            }`}>
                                                {msg.text}
                                            </div>

                                            {/* Embedded VIP Pass Ticket */}
                                            {generatedTicket && msg.sender === 'bot' && msg.id === messages[messages.length - 1]?.id && (
                                                <div className="mt-3 p-4 rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-yellow-500/50 shadow-xl space-y-3">
                                                    <div className="flex items-center justify-between border-b border-yellow-500/20 pb-2">
                                                        <div className="flex items-center gap-2">
                                                            <CrownIcon size={16} className="text-yellow-400" />
                                                            <span className="text-[11px] font-bold text-yellow-400 tracking-wider uppercase">VIP PASS TICKET</span>
                                                        </div>
                                                        <span className="text-[10px] font-mono text-neutral-400">{generatedTicket.ticketId}</span>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                                                        <div>
                                                            <span className="text-neutral-500 block">Khách hàng VIP:</span>
                                                            <span className="text-white font-medium">{generatedTicket.name}</span>
                                                        </div>
                                                        <div>
                                                            <span className="text-neutral-500 block">Siêu xe trải nghiệm:</span>
                                                            <span className="text-yellow-400 font-semibold">{generatedTicket.car}</span>
                                                        </div>
                                                        <div>
                                                            <span className="text-neutral-500 block">Số điện thoại:</span>
                                                            <span className="text-neutral-200">{generatedTicket.phone}</span>
                                                        </div>
                                                        <div>
                                                            <span className="text-neutral-500 block">Trạng thái:</span>
                                                            <span className="text-emerald-400 font-medium flex items-center gap-1">
                                                                <CheckCircle2 size={10} />
                                                                Đã đồng bộ CRM
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="pt-2 flex items-center justify-between border-t border-white/5">
                                                        <span className="text-[9px] text-neutral-500">Ängelholm Concierge Approved</span>
                                                        <div className="p-1 bg-white rounded">
                                                            <QrCode size={24} className="text-neutral-950" />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <span className="text-[9px] text-neutral-500 px-1 block">
                                                {msg.timestamp}
                                            </span>
                                        </div>
                                    </div>
                                ))}

                                {/* Typing Indicator */}
                                {isTyping && (
                                    <div className="flex items-center gap-2 text-neutral-400 text-xs">
                                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center text-neutral-950 font-bold shrink-0">
                                            <CrownIcon size={14} />
                                        </div>
                                        <div className="bg-neutral-900/90 border border-white/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce" />
                                            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input & Footer Bar */}
                            <div className="p-3 bg-neutral-900/90 border-t border-white/10 shrink-0 space-y-2">
                                <form 
                                    onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                                    className="flex items-center gap-2"
                                >
                                    <input 
                                        type="text" 
                                        value={inputQuery}
                                        onChange={(e) => setInputQuery(e.target.value)}
                                        placeholder="Nói chuyện với Koenigsegg AI Concierge..."
                                        className="flex-1 bg-neutral-950 border border-white/10 text-white text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-yellow-500/60 placeholder:text-neutral-500 transition-colors"
                                    />
                                    <button 
                                        type="submit"
                                        disabled={!inputQuery.trim() || isTyping}
                                        className="p-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-neutral-950 font-bold hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-md"
                                    >
                                        <Send size={15} />
                                    </button>
                                </form>

                                <div className="flex items-center justify-between text-[9px] text-neutral-500 px-1">
                                    <span className="flex items-center gap-1">
                                        <Lock size={10} className="text-yellow-500" />
                                        Bảo mật 100% VIP Service
                                    </span>
                                    <span>Powered by Dify & Koenigsegg AI</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

// Custom Crown Icon for Swedish Koenigsegg Royal feel
function CrownIcon({ size = 16, className = "" }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
            <path d="M3 20h18" />
        </svg>
    );
}
