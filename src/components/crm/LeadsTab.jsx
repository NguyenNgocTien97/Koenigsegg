import React, { useState } from 'react';
import { 
    Calendar, Phone, Mail, MessageSquare, Car, Clock, 
    Search, Filter, LayoutGrid, List, User, X, 
    ChevronRight, Sparkles, ExternalLink, FileText, Check, AlertCircle, ArrowUpRight,
    DollarSign, Lock, AlertTriangle, GripVertical, Download
} from 'lucide-react';
import { exportToCSV } from '../../utils/exportUtils';

export default function LeadsTab({ bookings, loading, error, getStatusBadge, handleStatusChange, setBookings }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('Tất cả');
    const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'table'
    const [selectedLead, setSelectedLead] = useState(null);
    const [leadNote, setLeadNote] = useState('');
    const [dragOverCardId, setDragOverCardId] = useState(null);
    
    // Helper to check if a lead is locked (either 'Hủy' or 'Hoàn tất')
    const isLeadLocked = (status) => status === 'Hủy' || status === 'Hoàn tất';

    // Status Confirmation Modal State (supports Hủy and Hoàn tất)
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, leadId: null, leadName: '', targetStatus: null, swapTargetId: null });

    // Helper to reorder/swap bookings array position
    const reorderBookings = (sourceId, targetId, targetStatus) => {
        if (!setBookings) return;
        setBookings(prev => {
            const list = [...prev];
            const sourceIndex = list.findIndex(b => String(b.id) === String(sourceId));
            const targetIndex = list.findIndex(b => String(b.id) === String(targetId));

            if (sourceIndex === -1 || targetIndex === -1) return prev;

            const [movedItem] = list.splice(sourceIndex, 1);
            const updatedItem = targetStatus ? { ...movedItem, status: targetStatus } : movedItem;

            list.splice(targetIndex, 0, updatedItem);
            return list;
        });
    };

    // Cấu hình 5 cột Kanban theo quy trình chuẩn
    const KANBAN_COLUMNS = [
        {
            id: 'Chờ xử lý',
            title: 'Chờ Xử Lý',
            badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
            dotBg: 'bg-amber-400',
            borderHover: 'hover:border-amber-500/40',
            cardAccent: 'from-amber-500/10 via-transparent to-transparent'
        },
        {
            id: 'Đã liên hệ',
            title: 'Đã Liên Hệ',
            badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
            dotBg: 'bg-blue-400',
            borderHover: 'hover:border-blue-500/40',
            cardAccent: 'from-blue-500/10 via-transparent to-transparent'
        },
        {
            id: 'Đã thanh toán',
            title: 'Đã Thanh Toán',
            badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
            dotBg: 'bg-emerald-400',
            borderHover: 'hover:border-emerald-500/40',
            cardAccent: 'from-emerald-500/10 via-transparent to-transparent'
        },
        {
            id: 'Hoàn tất',
            title: 'Hoàn Tất (Khóa)',
            badgeBg: 'bg-green-500/10 text-green-400 border-green-500/30',
            dotBg: 'bg-green-400',
            borderHover: 'hover:border-green-500/40',
            cardAccent: 'from-green-500/10 via-transparent to-transparent'
        },
        {
            id: 'Hủy',
            title: 'Hủy Đơn (Khóa)',
            badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
            dotBg: 'bg-rose-400',
            borderHover: 'hover:border-rose-500/40',
            cardAccent: 'from-rose-500/10 via-transparent to-transparent'
        }
    ];

    // Drag and Drop Handlers (HTML5 Native Drag API)
    const handleDragStart = (e, lead) => {
        if (isLeadLocked(lead.status)) {
            e.preventDefault();
            return;
        }
        e.dataTransfer.setData('text/plain', String(lead.id));
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, targetStatus) => {
        e.preventDefault();
        setDragOverCardId(null);
        const leadIdStr = e.dataTransfer.getData('text/plain');
        if (!leadIdStr) return;

        const lead = bookings.find(b => String(b.id) === String(leadIdStr));
        if (!lead || isLeadLocked(lead.status)) return; // Cannot modify locked lead

        if (targetStatus === 'Hủy' || targetStatus === 'Hoàn tất') {
            setConfirmModal({
                isOpen: true,
                leadId: lead.id,
                leadName: lead.customer_name || 'Khách hàng VIP',
                targetStatus: targetStatus
            });
        } else if (lead.status !== targetStatus) {
            handleStatusChange(lead.id, targetStatus);
        }
    };

    const handleDropOnCard = (e, targetLead) => {
        e.preventDefault();
        e.stopPropagation(); // Stop event from bubbling to column container
        setDragOverCardId(null);

        const leadIdStr = e.dataTransfer.getData('text/plain');
        if (!leadIdStr) return;

        const sourceLead = bookings.find(b => String(b.id) === String(leadIdStr));
        if (!sourceLead || isLeadLocked(sourceLead.status)) return; // Cannot modify locked lead
        if (String(sourceLead.id) === String(targetLead.id)) return; // Dropped on itself

        if (sourceLead.status !== targetLead.status && (targetLead.status === 'Hủy' || targetLead.status === 'Hoàn tất')) {
            setConfirmModal({
                isOpen: true,
                leadId: sourceLead.id,
                leadName: sourceLead.customer_name || 'Khách hàng VIP',
                targetStatus: targetLead.status,
                swapTargetId: targetLead.id
            });
            return;
        }

        if (sourceLead.status !== targetLead.status) {
            handleStatusChange(sourceLead.id, targetLead.status);
        }

        reorderBookings(sourceLead.id, targetLead.id, targetLead.status);
    };

    const triggerStatusChangeWithCheck = (leadId, newStatus) => {
        const lead = bookings.find(b => b.id === leadId);
        if (!lead || isLeadLocked(lead.status)) return;

        if (newStatus === 'Hủy' || newStatus === 'Hoàn tất') {
            setConfirmModal({
                isOpen: true,
                leadId: lead.id,
                leadName: lead.customer_name || 'Khách hàng VIP',
                targetStatus: newStatus
            });
        } else {
            handleStatusChange(leadId, newStatus);
        }
    };

    const executeStatusConfirmation = () => {
        if (confirmModal.leadId && confirmModal.targetStatus) {
            handleStatusChange(confirmModal.leadId, confirmModal.targetStatus);
            if (confirmModal.swapTargetId) {
                reorderBookings(confirmModal.leadId, confirmModal.swapTargetId, confirmModal.targetStatus);
            }
        }
        setConfirmModal({ isOpen: false, leadId: null, leadName: '', targetStatus: null, swapTargetId: null });
    };

    // Lọc theo từ khóa tìm kiếm
    const searchFilteredBookings = bookings.filter(b => {
        const term = searchTerm.toLowerCase();
        return (
            (b.customer_name && b.customer_name.toLowerCase().includes(term)) ||
            (b.customer_email && b.customer_email.toLowerCase().includes(term)) ||
            (b.phone_number && b.phone_number.includes(term)) ||
            (b.car_id && b.car_id.toLowerCase().includes(term))
        );
    });

    // Lọc riêng cho Table View (lọc thêm statusFilter)
    const tableFilteredBookings = searchFilteredBookings.filter(b => {
        return statusFilter === 'Tất cả' || b.status === statusFilter;
    });

    // Lấy tên viết tắt làm Avatar
    const getInitials = (name) => {
        if (!name) return 'VIP';
        const parts = name.trim().split(' ');
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    const handleExportLeadsCSV = () => {
        const targetData = viewMode === 'table' ? tableFilteredBookings : searchFilteredBookings;
        const headers = [
            { key: 'id', label: 'Mã Số Lead' },
            { key: 'customer_name', label: 'Tên Khách Hàng VIP' },
            { key: 'customer_email', label: 'Email' },
            { key: 'phone_number', label: 'Số Điện Thoại' },
            { key: 'car_id', label: 'Mẫu Siêu Xe Mơ Ước' },
            { key: 'location', label: 'Showroom Đăng Ký' },
            { key: 'status', label: 'Trạng Thái Xử Lý' },
            { key: 'booking_date', label: 'Ngày Hẹn Xem Xe' },
            { key: 'notes', label: 'Ghi Chú Yêu Cầu Special' },
            { key: 'created_at', label: 'Thời Gian Khởi Tạo' }
        ];
        exportToCSV(`danh_sach_vip_leads_koenigsegg_${new Date().toISOString().split('T')[0]}.csv`, targetData, headers);
    };

    return (
        <div className="space-y-6">
            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-neutral-950/60 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl md:text-3xl font-light tracking-wider uppercase text-white">Quản Lý Leads & Đặt Lịch</h1>
                        <span className="px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
                            VIP CRM
                        </span>
                    </div>
                    <p className="text-neutral-400 text-xs md:text-sm mt-1">Danh sách yêu cầu trải nghiệm siêu xe từ Database (Kéo thả Kanban & Khóa đơn hủy)</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {/* Export CSV Button */}
                    <button
                        onClick={handleExportLeadsCSV}
                        className="flex items-center gap-2 px-3.5 py-2 bg-neutral-900 border border-white/10 text-neutral-300 hover:text-yellow-400 hover:border-yellow-500/30 text-xs rounded-xl transition-all cursor-pointer shadow-sm"
                        title="Xuất thông tin VIP Leads ra file CSV"
                    >
                        <Download size={14} className="text-yellow-500" />
                        <span>Xuất CSV Leads</span>
                    </button>

                    {/* Search box */}
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                        <input 
                            type="text" 
                            placeholder="Tìm kiếm tên, email, xe..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-neutral-900/90 border border-white/10 text-white text-xs pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-yellow-500/50 w-60 lg:w-72 transition-all"
                        />
                    </div>

                    {/* View Switcher (Kanban vs Table) */}
                    <div className="flex items-center bg-neutral-900 border border-white/10 rounded-xl p-1 text-xs">
                        <button
                            onClick={() => setViewMode('kanban')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                                viewMode === 'kanban' 
                                    ? 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-400 border border-yellow-500/30 font-medium shadow-sm' 
                                    : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            <LayoutGrid size={15} />
                            <span>Kanban (5 Cột)</span>
                        </button>

                        <button
                            onClick={() => setViewMode('table')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                                viewMode === 'table' 
                                    ? 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-400 border border-yellow-500/30 font-medium shadow-sm' 
                                    : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            <List size={15} />
                            <span>Bảng</span>
                        </button>
                    </div>

                    {/* Filter by status (chỉ xuất hiện ở Table View) */}
                    {viewMode === 'table' && (
                        <div className="flex items-center gap-1 bg-neutral-900 border border-white/10 rounded-xl p-1 text-xs overflow-x-auto no-scrollbar">
                            <Filter size={14} className="text-neutral-500 ml-2 mr-1 shrink-0" />
                            {['Tất cả', 'Chờ xử lý', 'Đã liên hệ', 'Đã thanh toán', 'Hoàn tất', 'Hủy'].map((st) => (
                                <button
                                    key={st}
                                    onClick={() => setStatusFilter(st)}
                                    className={`px-3 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
                                        statusFilter === st ? 'bg-white/10 text-white font-semibold' : 'text-neutral-400 hover:text-white'
                                    }`}
                                >
                                    {st}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-6 py-4 rounded-xl flex items-center gap-3 text-sm">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                </div>
            )}

            {/* ==================== KANBAN BOARD VIEW (5 COLUMNS WITH DRAG & DROP) ==================== */}
            {viewMode === 'kanban' && (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 min-h-[600px]">
                    {KANBAN_COLUMNS.map((col) => {
                        const columnLeads = searchFilteredBookings.filter(b => b.status === col.id);

                        return (
                            <div 
                                key={col.id}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop(e, col.id)}
                                className="flex flex-col bg-neutral-950/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md transition-all hover:border-white/20"
                            >
                                {/* Column Header */}
                                <div className="p-3.5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2.5 h-2.5 rounded-full ${col.dotBg} shadow-sm`}></span>
                                        <h3 className="text-xs font-bold tracking-wide text-white uppercase">{col.title}</h3>
                                    </div>
                                    <span className={`text-[11px] px-2.5 py-0.5 rounded-full border font-mono font-bold ${col.badgeBg}`}>
                                        {columnLeads.length}
                                    </span>
                                </div>

                                {/* Column Cards Container - Scrollbar Hidden */}
                                <div className="p-3 space-y-3 flex-1 overflow-y-auto max-h-[750px] no-scrollbar">
                                    {loading ? (
                                        <div className="p-8 text-center text-xs text-neutral-500 font-light animate-pulse">
                                            Đang tải dữ liệu...
                                        </div>
                                    ) : columnLeads.length === 0 ? (
                                        <div className="p-8 text-center border border-dashed border-white/5 rounded-xl">
                                            <p className="text-xs text-neutral-500 italic">Kéo thả lead vào đây</p>
                                        </div>
                                    ) : (
                                        columnLeads.map((lead) => {
                                            const isLocked = isLeadLocked(lead.status);

                                            return (
                                                <div
                                                    key={lead.id}
                                                    draggable={!isLocked}
                                                    onDragStart={(e) => handleDragStart(e, lead)}
                                                    onDragOver={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        if (!isLocked && dragOverCardId !== lead.id) {
                                                            setDragOverCardId(lead.id);
                                                        }
                                                    }}
                                                    onDragLeave={(e) => {
                                                        e.preventDefault();
                                                        setDragOverCardId(null);
                                                    }}
                                                    onDrop={(e) => handleDropOnCard(e, lead)}
                                                    onClick={() => {
                                                        setSelectedLead(lead);
                                                        setLeadNote('');
                                                    }}
                                                    className={`group relative bg-neutral-900/80 hover:bg-neutral-900 border transition-all duration-200 ${
                                                        dragOverCardId === lead.id 
                                                            ? 'ring-2 ring-yellow-400 border-yellow-400 bg-yellow-500/10 scale-[1.02] shadow-[0_0_25px_rgba(234,179,8,0.25)]' 
                                                            : ''
                                                    } ${
                                                        isLocked 
                                                            ? (lead.status === 'Hủy' 
                                                                ? 'border-rose-500/30 opacity-70 bg-neutral-950/80 cursor-not-allowed' 
                                                                : 'border-emerald-500/30 opacity-80 bg-neutral-950/80 cursor-not-allowed') 
                                                            : 'border-white/10 hover:border-yellow-500/40 cursor-grab active:cursor-grabbing'
                                                    } rounded-xl p-4 shadow-lg hover:shadow-2xl overflow-hidden`}
                                                >
                                                    {/* Gradient Top Accent */}
                                                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${col.cardAccent}`}></div>

                                                    {/* Card Header: Avatar & Customer Name */}
                                                    <div className="flex items-start justify-between gap-2 mb-2.5">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-600/30 border border-yellow-500/40 flex items-center justify-center text-yellow-300 font-semibold text-[11px] tracking-wider shrink-0 shadow-inner">
                                                                {getInitials(lead.customer_name)}
                                                            </div>
                                                            <div>
                                                                <h4 className="text-xs font-bold text-white group-hover:text-yellow-400 transition-colors line-clamp-1">
                                                                    {lead.customer_name || 'Khách hàng VIP'}
                                                                </h4>
                                                                <div className="flex items-center gap-1 text-[11px] text-yellow-500/90 font-medium mt-0.5">
                                                                    <Car size={12} className="shrink-0 text-yellow-500" />
                                                                    <span className="line-clamp-1">{lead.car_id || 'Mẫu siêu xe'}</span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {isLocked ? (
                                                            <Lock size={14} className={lead.status === 'Hủy' ? 'text-rose-400 shrink-0 mt-1' : 'text-emerald-400 shrink-0 mt-1'} />
                                                        ) : (
                                                            <GripVertical size={14} className="text-neutral-600 group-hover:text-neutral-400 shrink-0 mt-1" />
                                                        )}
                                                    </div>

                                                    {/* Card Message Preview */}
                                                    {lead.message && (
                                                        <div className="bg-black/40 border border-white/5 rounded-lg p-2 mb-2.5 text-[11px] text-neutral-300 italic line-clamp-2 flex items-start gap-1">
                                                            <MessageSquare size={11} className="mt-0.5 shrink-0 text-neutral-500" />
                                                            <span>"{lead.message}"</span>
                                                        </div>
                                                    )}

                                                    {/* Contact Details & Quick Call */}
                                                    <div className="space-y-1 text-[11px] text-neutral-400 border-t border-white/5 pt-2.5">
                                                        <div className="flex items-center justify-between text-neutral-400">
                                                            <div className="flex items-center gap-1 line-clamp-1">
                                                                <Mail size={11} className="text-neutral-500 shrink-0" />
                                                                <span className="truncate">{lead.customer_email}</span>
                                                            </div>
                                                            <a 
                                                                href={`mailto:${lead.customer_email}`}
                                                                onClick={(e) => e.stopPropagation()}
                                                                title="Gửi Email"
                                                                className="p-1 hover:bg-white/10 rounded text-neutral-400 hover:text-white transition-colors"
                                                            >
                                                                <ExternalLink size={11} />
                                                            </a>
                                                        </div>

                                                        {lead.phone_number && (
                                                            <div className="flex items-center justify-between text-neutral-400">
                                                                <div className="flex items-center gap-1">
                                                                    <Phone size={11} className="text-neutral-500 shrink-0" />
                                                                    <span>{lead.phone_number}</span>
                                                                </div>
                                                                <a 
                                                                    href={`tel:${lead.phone_number}`}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    title="Gọi điện"
                                                                    className="p-1 hover:bg-white/10 rounded text-amber-400 hover:text-amber-300 transition-colors"
                                                                >
                                                                    <Phone size={11} />
                                                                </a>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Card Footer: Quick Status Switcher / Locked Badge */}
                                                    <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-neutral-500">
                                                        <div className="flex items-center gap-1 font-mono">
                                                            <Clock size={10} />
                                                            <span>{lead.created_at ? new Date(lead.created_at).toLocaleDateString('vi-VN') : 'Mới tạo'}</span>
                                                        </div>

                                                        {isLocked ? (
                                                            <span className={`px-2 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                                                                lead.status === 'Hủy' 
                                                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
                                                                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                                            }`}>
                                                                <Lock size={9} /> {lead.status === 'Hủy' ? '🔒 Khóa (Hủy)' : '🔒 Khóa (Hoàn tất)'}
                                                            </span>
                                                        ) : (
                                                            <select
                                                                value={lead.status}
                                                                onClick={(e) => e.stopPropagation()}
                                                                onChange={(e) => {
                                                                    e.stopPropagation();
                                                                    triggerStatusChangeWithCheck(lead.id, e.target.value);
                                                                }}
                                                                className="bg-black/60 border border-white/10 text-neutral-300 text-[10px] px-1.5 py-0.5 rounded focus:outline-none focus:border-yellow-500/50 cursor-pointer"
                                                            >
                                                                <option value="Chờ xử lý">Chờ xử lý</option>
                                                                <option value="Đã liên hệ">Đã liên hệ</option>
                                                                <option value="Đã thanh toán">Đã thanh toán</option>
                                                                <option value="Hoàn tất">Hoàn tất</option>
                                                                <option value="Hủy">Hủy đơn</option>
                                                            </select>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ==================== TABLE VIEW (WITH NO-SCROLLBAR) ==================== */}
            {viewMode === 'table' && (
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden backdrop-blur-md">
                    <div className="overflow-x-auto max-h-[700px] overflow-y-auto no-scrollbar">
                        <table className="w-full text-left text-sm border-collapse">
                            <thead className="sticky top-0 z-20 bg-neutral-950 border-b border-white/15">
                                <tr className="bg-neutral-950">
                                    <th className="px-6 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15 shadow-sm">Khách Hàng</th>
                                    <th className="px-6 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15 shadow-sm">Thông Tin Liên Hệ</th>
                                    <th className="px-6 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15 shadow-sm">Dòng Xe Mẫu</th>
                                    <th className="px-6 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15 shadow-sm">Lời Nhắn / Yêu Cầu</th>
                                    <th className="px-6 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15 shadow-sm">Trạng Thái</th>
                                    <th className="px-6 py-4 font-bold text-neutral-300 text-xs uppercase tracking-wider bg-neutral-950 sticky top-0 z-20 border-b border-white/15 shadow-sm">Thời Gian</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-neutral-500 font-light">
                                            Đang tải dữ liệu từ Database...
                                        </td>
                                    </tr>
                                ) : tableFilteredBookings.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-neutral-500 font-light">
                                            Không tìm thấy Lead nào phù hợp.
                                        </td>
                                    </tr>
                                ) : (
                                    tableFilteredBookings.map((b) => {
                                        const isLocked = isLeadLocked(b.status);

                                        return (
                                            <tr 
                                                key={b.id} 
                                                onClick={() => {
                                                    setSelectedLead(b);
                                                    setLeadNote('');
                                                }}
                                                className={`hover:bg-white/[0.03] transition-colors group cursor-pointer ${
                                                    isLocked ? (b.status === 'Hủy' ? 'bg-rose-950/10' : 'bg-emerald-950/10') : ''
                                                }`}
                                            >
                                                <td className="px-6 py-5 align-top">
                                                    <div className="font-medium text-white group-hover:text-yellow-400 transition-colors flex items-center gap-2">
                                                        <span>{b.customer_name}</span>
                                                        <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-yellow-500" />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 align-top">
                                                    <div className="flex flex-col gap-2 text-neutral-400">
                                                        <div className="flex items-center gap-2">
                                                            <Mail size={14} />
                                                            <a href={`mailto:${b.customer_email}`} onClick={(e) => e.stopPropagation()} className="hover:text-white transition-colors">{b.customer_email}</a>
                                                        </div>
                                                        {b.phone_number && (
                                                            <div className="flex items-center gap-2">
                                                                <Phone size={14} />
                                                                <a href={`tel:${b.phone_number}`} onClick={(e) => e.stopPropagation()} className="hover:text-white transition-colors">{b.phone_number}</a>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 align-top">
                                                    <div className="flex items-center gap-2 text-neutral-300">
                                                        <Car size={16} className="text-yellow-500" />
                                                        <span className="font-medium">{b.car_id || 'Chưa xác định'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 align-top">
                                                    <div className="text-neutral-400 max-w-xs break-words line-clamp-3">
                                                        {b.message ? (
                                                            <div className="flex items-start gap-2">
                                                                <MessageSquare size={14} className="mt-0.5 shrink-0 text-neutral-500" />
                                                                <span>{b.message}</span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-neutral-600 italic">Không có lời nhắn</span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 align-top">
                                                    <div className="flex flex-col gap-3 items-start" onClick={(e) => e.stopPropagation()}>
                                                        {getStatusBadge(b.status)}
                                                        {isLocked ? (
                                                            <span className={`text-[11px] font-semibold italic flex items-center gap-1 ${
                                                                b.status === 'Hủy' ? 'text-rose-400' : 'text-emerald-400'
                                                            }`}>
                                                                <Lock size={11} /> Đã khóa vĩnh viễn
                                                            </span>
                                                        ) : (
                                                            <select 
                                                                value={b.status}
                                                                onChange={(e) => triggerStatusChangeWithCheck(b.id, e.target.value)}
                                                                className="bg-black/50 border border-white/10 text-white text-xs px-2 py-1.5 rounded focus:outline-none focus:border-yellow-500/50 transition-colors cursor-pointer"
                                                            >
                                                                <option value="Chờ xử lý">Chờ xử lý</option>
                                                                <option value="Đã liên hệ">Đã liên hệ</option>
                                                                <option value="Đã thanh toán">Đã thanh toán</option>
                                                                <option value="Hoàn tất">Hoàn tất</option>
                                                                <option value="Hủy">Hủy đơn</option>
                                                            </select>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 align-top">
                                                    <div className="flex flex-col gap-1 text-neutral-400 text-xs font-mono">
                                                        <div className="flex items-center gap-1.5">
                                                            <Calendar size={12} />
                                                            {b.created_at ? new Date(b.created_at).toLocaleDateString('vi-VN') : 'Hôm nay'}
                                                        </div>
                                                        <div className="flex items-center gap-1.5">
                                                            <Clock size={12} />
                                                            {b.created_at ? new Date(b.created_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* ==================== DYNAMIC STATUS CHANGE CONFIRMATION MODAL ==================== */}
            {confirmModal.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
                    <div className={`bg-neutral-950 border ${
                        confirmModal.targetStatus === 'Hủy' ? 'border-rose-500/40' : 'border-emerald-500/40'
                    } rounded-2xl p-6 md:p-8 max-w-md w-full relative shadow-2xl space-y-5`}>
                        <div className="flex items-center gap-3">
                            {confirmModal.targetStatus === 'Hủy' ? (
                                <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 shrink-0">
                                    <AlertTriangle size={24} />
                                </div>
                            ) : (
                                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shrink-0">
                                    <Check size={24} />
                                </div>
                            )}
                            <div>
                                <h3 className="text-base font-bold text-white uppercase tracking-wider">
                                    {confirmModal.targetStatus === 'Hủy' ? 'Xác Nhận Hủy & Khóa Đơn' : '🎉 Xác Nhận Hoàn Tất Thương Vụ'}
                                </h3>
                                <p className={`text-xs font-medium mt-0.5 ${
                                    confirmModal.targetStatus === 'Hủy' ? 'text-rose-400' : 'text-emerald-400'
                                }`}>
                                    Quy trình xác nhận CRM VIP Koenigsegg
                                </p>
                            </div>
                        </div>

                        <div className={`bg-neutral-900/90 border ${
                            confirmModal.targetStatus === 'Hủy' ? 'border-rose-500/20' : 'border-emerald-500/20'
                        } rounded-xl p-4 text-xs text-neutral-300 leading-relaxed space-y-2`}>
                            <p className="font-semibold text-white">
                                Bạn có chắc chắn muốn chuyển Lead <span className="text-yellow-400">{confirmModal.leadName}</span> sang trạng thái <span className={`uppercase font-bold ${
                                    confirmModal.targetStatus === 'Hủy' ? 'text-rose-400' : 'text-emerald-400'
                                }`}>{confirmModal.targetStatus === 'Hủy' ? 'HỦY ĐƠN' : 'HOÀN TẤT'}</span> không?
                            </p>
                            {confirmModal.targetStatus === 'Hủy' ? (
                                <p className="text-neutral-400 italic">
                                    ⚠️ Sau khi đã xác nhận Hủy, đơn thương vụ sẽ bị <span className="text-white font-bold underline">KHÓA vĩnh viễn</span> và không thể mở lại hoặc chỉnh sửa thông tin.
                                </p>
                            ) : (
                                <p className="text-neutral-400 italic">
                                    ✨ Hành động này sẽ xác nhận khách hàng đã hoàn thành đầy đủ nghĩa vụ thanh toán & bàn giao siêu xe thành công.
                                </p>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmModal({ isOpen: false, leadId: null, leadName: '', targetStatus: null })}
                                className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 text-xs font-semibold uppercase rounded-xl transition-colors cursor-pointer"
                            >
                                Hủy Thao Tác
                            </button>
                            <button
                                onClick={executeStatusConfirmation}
                                className={`flex-1 py-3 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg cursor-pointer flex items-center justify-center gap-1.5 ${
                                    confirmModal.targetStatus === 'Hủy'
                                        ? 'bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 shadow-rose-500/20'
                                        : 'bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-500 hover:to-green-600 shadow-emerald-500/20'
                                }`}
                            >
                                {confirmModal.targetStatus === 'Hủy' ? <Lock size={14} /> : <Check size={14} />}
                                <span>{confirmModal.targetStatus === 'Hủy' ? 'Xác Nhận & Khóa' : 'Xác Nhận Chốt Đơn'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ==================== SIDE DETAIL DRAWER ==================== */}
            {selectedLead && (
                <>
                    {/* Backdrop */}
                    <div 
                        onClick={() => setSelectedLead(null)}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 animate-in fade-in duration-200"
                    ></div>

                    {/* Drawer Panel - No Scrollbar */}
                    <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-neutral-950 border-l border-white/10 z-50 p-6 md:p-8 overflow-y-auto no-scrollbar flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
                        <div className="space-y-6">
                            {/* Header */}
                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <div className="flex items-center gap-2">
                                    <Sparkles size={16} className="text-yellow-500" />
                                    <h2 className="text-lg font-semibold tracking-wider text-white uppercase">Hồ Sơ Lead Chi Tiết</h2>
                                </div>
                                <button 
                                    onClick={() => setSelectedLead(null)}
                                    className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Customer Profile Box */}
                            <div className="bg-gradient-to-br from-neutral-900 to-black border border-white/10 rounded-2xl p-5 relative overflow-hidden">
                                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl"></div>

                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-amber-600/40 border border-yellow-500/50 flex items-center justify-center text-yellow-300 font-bold text-lg tracking-wider shadow-lg">
                                        {getInitials(selectedLead.customer_name)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{selectedLead.customer_name}</h3>
                                        <span className="text-xs text-yellow-400/90 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded-full font-medium inline-block mt-1">
                                            Khách hàng quan tâm
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2.5 pt-3 border-t border-white/10 text-sm">
                                    <div className="flex items-center justify-between text-neutral-300">
                                        <span className="text-neutral-500 text-xs flex items-center gap-1.5">
                                            <Mail size={14} /> Email
                                        </span>
                                        <a href={`mailto:${selectedLead.customer_email}`} className="text-yellow-400 hover:underline font-mono text-xs">
                                            {selectedLead.customer_email}
                                        </a>
                                    </div>

                                    {selectedLead.phone_number && (
                                        <div className="flex items-center justify-between text-neutral-300">
                                            <span className="text-neutral-500 text-xs flex items-center gap-1.5">
                                                <Phone size={14} /> Điện thoại
                                            </span>
                                            <a href={`tel:${selectedLead.phone_number}`} className="text-amber-400 hover:underline font-mono text-xs">
                                                {selectedLead.phone_number}
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Car Interested */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                    <Car size={14} className="text-yellow-500" /> Dòng Xe Quan Tâm
                                </label>
                                <div className="bg-neutral-900 border border-yellow-500/30 rounded-xl p-4 flex items-center justify-between">
                                    <span className="text-lg font-bold text-white tracking-wider">
                                        {selectedLead.car_id || 'Chưa xác định'}
                                    </span>
                                    <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 font-medium">
                                        Koenigsegg Fleet
                                    </span>
                                </div>
                            </div>

                            {/* Request Message */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                    <MessageSquare size={14} className="text-yellow-500" /> Yêu Cầu / Lời Nhắn Từ Khách Hàng
                                </label>
                                <div className="bg-neutral-900/90 border border-white/10 rounded-xl p-4 text-sm text-neutral-200 leading-relaxed italic">
                                    {selectedLead.message ? `"${selectedLead.message}"` : <span className="text-neutral-500 font-normal">Không có lời nhắn nào được gửi kèm.</span>}
                                </div>
                            </div>

                            {/* Status Update Selector */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                    <Check size={14} className="text-yellow-500" /> Cập Nhật Trạng Thái Dịch Vụ
                                </label>
                                {isLeadLocked(selectedLead.status) ? (
                                    <div className={`p-3 border rounded-xl text-xs font-medium flex items-center gap-2 ${
                                        selectedLead.status === 'Hủy' 
                                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' 
                                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                    }`}>
                                        <Lock size={15} />
                                        <span>Đơn thương vụ đã bị KHÓA do ở trạng thái "{selectedLead.status}".</span>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        {['Chờ xử lý', 'Đã liên hệ', 'Đã thanh toán', 'Hoàn tất', 'Hủy'].map((st) => (
                                            <button
                                                key={st}
                                                onClick={() => {
                                                    if (st === 'Hủy' || st === 'Hoàn tất') {
                                                        setSelectedLead(null);
                                                        triggerStatusChangeWithCheck(selectedLead.id, st);
                                                    } else {
                                                        handleStatusChange(selectedLead.id, st);
                                                        setSelectedLead({ ...selectedLead, status: st });
                                                    }
                                                }}
                                                className={`p-3 rounded-xl border text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                                    selectedLead.status === st 
                                                        ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/60 shadow-lg' 
                                                        : 'bg-neutral-900 border-white/10 text-neutral-400 hover:text-white hover:border-white/20'
                                                }`}
                                            >
                                                <span>{st}</span>
                                                {selectedLead.status === st && <Check size={14} className="text-yellow-400" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Sales Note Input */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                                    <FileText size={14} className="text-yellow-500" /> Ghi Chú Tư Vấn Nội Bộ (Sales Notes)
                                </label>
                                <textarea
                                    rows="3"
                                    placeholder="Nhập ghi chú cá nhân hóa cho khách hàng này (vd: Khách muốn lái thử vào thứ 7, sở thích màu sơn đỏ Carbon...)"
                                    value={leadNote}
                                    onChange={(e) => setLeadNote(e.target.value)}
                                    className="w-full bg-neutral-900 border border-white/10 text-white text-xs p-3 rounded-xl focus:outline-none focus:border-yellow-500/50 transition-all resize-none placeholder:text-neutral-600"
                                ></textarea>
                            </div>
                        </div>

                        {/* Drawer Footer Actions */}
                        <div className="pt-6 border-t border-white/10 flex items-center gap-3">
                            <a
                                href={`mailto:${selectedLead.customer_email}`}
                                className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold text-xs uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-yellow-500/20"
                            >
                                <Mail size={15} />
                                <span>Gửi Email Trực Tiếp</span>
                            </a>
                            {selectedLead.phone_number && (
                                <a
                                    href={`tel:${selectedLead.phone_number}`}
                                    className="bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-white p-3 rounded-xl transition-colors"
                                    title="Gọi ngay"
                                >
                                    <Phone size={16} />
                                </a>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
