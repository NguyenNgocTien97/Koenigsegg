import React, { useState } from 'react';
import { 
    UserCheck, Award, Briefcase, Mail, Phone, Shield, Star, Plus, 
    DollarSign, TrendingUp, AlertTriangle, UserPlus, X, Check, Globe, Users, ArrowUpRight
} from 'lucide-react';

export default function HrTab() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [toastMessage, setToastMessage] = useState('');

    const [teamMembers, setTeamMembers] = useState([
        {
            id: 1,
            name: 'Trần Thị B',
            role: 'Global VIP Relationship Manager',
            location: 'Monaco Office',
            email: 'thi.b@koenigsegg.com',
            phone: '+377 98 97 00 11',
            leads: 19,
            salesCompleted: '$21.0M',
            kpiWinRate: '21.5%',
            commission: '$315.000',
            status: 'Đang tiếp khách VIP',
            statusColor: 'bg-yellow-500',
            isOverloaded: true,
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'
        },
        {
            id: 2,
            name: 'Nguyễn Văn A',
            role: 'Senior Sales Advisor',
            location: 'Ängelholm, Sweden',
            email: 'van.a@koenigsegg.com',
            phone: '+46 431 45 86 01',
            leads: 14,
            salesCompleted: '$18.4M',
            kpiWinRate: '18.2%',
            commission: '$276.000',
            status: 'Online',
            statusColor: 'bg-green-500',
            isOverloaded: false,
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
        },
        {
            id: 3,
            name: 'Tariq Al-Mansoor',
            role: 'Middle East Regional Director',
            location: 'Dubai Showroom',
            email: 'tariq.m@koenigsegg.com',
            phone: '+971 4 388 9000',
            leads: 12,
            salesCompleted: '$14.6M',
            kpiWinRate: '16.8%',
            commission: '$219.000',
            status: 'Online',
            statusColor: 'bg-green-500',
            isOverloaded: false,
            avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80'
        },
        {
            id: 4,
            name: 'Lê Hoàng C',
            role: 'Head of Sales APAC',
            location: 'Singapore Office',
            email: 'hoang.c@koenigsegg.com',
            phone: '+65 6734 8899',
            leads: 8,
            salesCompleted: '$6.4M',
            kpiWinRate: '12.0%',
            commission: '$96.000',
            status: 'Offline',
            statusColor: 'bg-neutral-500',
            isOverloaded: false,
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80'
        }
    ]);

    const [newAdvisor, setNewAdvisor] = useState({
        name: '',
        role: 'Senior Sales Advisor',
        location: 'Monaco Office',
        email: '',
        phone: ''
    });

    const triggerToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 4000);
    };

    const handleAddMemberSubmit = (e) => {
        e.preventDefault();
        if (!newAdvisor.name || !newAdvisor.email) return;

        const created = {
            id: Date.now(),
            name: newAdvisor.name,
            role: newAdvisor.role,
            location: newAdvisor.location,
            email: newAdvisor.email,
            phone: newAdvisor.phone || '+46 431 45 00 00',
            leads: 0,
            salesCompleted: '$0.0M',
            kpiWinRate: '0.0%',
            commission: '$0',
            status: 'Online',
            statusColor: 'bg-green-500',
            isOverloaded: false,
            avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80`
        };

        setTeamMembers([created, ...teamMembers]);
        setIsAddModalOpen(false);
        setNewAdvisor({ name: '', role: 'Senior Sales Advisor', location: 'Monaco Office', email: '', phone: '' });
        triggerToast(`Đã bổ sung thành công Chuyên viên ${created.name} vào hệ thống CRM toàn cầu!`);
    };

    return (
        <div className="space-y-8 animate-fadeIn relative">
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-6 right-6 z-50 bg-neutral-900 border border-yellow-500/60 text-yellow-300 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
                    <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-400 shrink-0">
                        <Check size={18} />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-white block uppercase tracking-wider">Cập Nhật Nhân Sự Tác Chiến</span>
                        <span className="text-xs text-neutral-300">{toastMessage}</span>
                    </div>
                </div>
            )}

            {/* Header Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-neutral-950/60 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-yellow-500 uppercase tracking-widest mb-1">
                        <Users size={16} />
                        <span>GLOBAL SALES FORCE & EXECUTIVE HR</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-light tracking-wider uppercase text-white">Quản Lý Nhân Sự & Đội Ngũ Sales</h1>
                    <p className="text-neutral-400 text-xs md:text-sm mt-1">Danh sách Chuyên viên Tư vấn Khách hàng VIP toàn cầu, phân bổ Leads và tính toán hoa hồng</p>
                </div>

                <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 shrink-0"
                >
                    <Plus size={16} />
                    <span>Thêm Chuyên Viên Mới</span>
                </button>
            </div>

            {/* Overview Stats (4 Cards) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-neutral-900/60 border border-white/10 rounded-2xl p-5 backdrop-blur-md flex items-center gap-4 hover:border-white/20 transition-all">
                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded-xl shrink-0">
                        <UserCheck size={24} />
                    </div>
                    <div>
                        <span className="text-[11px] text-neutral-400 block uppercase font-medium tracking-wider">Tổng Nhân Sự Sales</span>
                        <span className="text-2xl font-bold text-white font-mono">{teamMembers.length} Chuyên Viên</span>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-emerald-500/30 rounded-2xl p-5 backdrop-blur-md flex items-center gap-4 hover:border-emerald-500/50 transition-all shadow-[0_0_15px_rgba(16,185,129,0.05)]">
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl shrink-0">
                        <Award size={24} />
                    </div>
                    <div>
                        <span className="text-[11px] text-neutral-400 block uppercase font-medium tracking-wider">Top Sales Tháng Này</span>
                        <span className="text-lg font-bold text-yellow-400 line-clamp-1">Trần Thị B ($21.0M)</span>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-white/10 rounded-2xl p-5 backdrop-blur-md flex items-center gap-4 hover:border-white/20 transition-all">
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl shrink-0">
                        <Briefcase size={24} />
                    </div>
                    <div>
                        <span className="text-[11px] text-neutral-400 block uppercase font-medium tracking-wider">TB Lead / Nhân Viên</span>
                        <span className="text-2xl font-bold text-white font-mono">13.3 Leads</span>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-amber-500/30 rounded-2xl p-5 backdrop-blur-md flex items-center gap-4 hover:border-amber-500/50 transition-all">
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl shrink-0">
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <span className="text-[11px] text-neutral-400 block uppercase font-medium tracking-wider">Tổng Quỹ Hoa Hồng Q3</span>
                        <span className="text-2xl font-bold text-emerald-400 font-mono">$906.000</span>
                    </div>
                </div>
            </div>

            {/* Team Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.map((member) => (
                    <div 
                        key={member.id} 
                        className={`bg-neutral-950/60 backdrop-blur-xl border rounded-2xl p-6 relative overflow-hidden group hover:shadow-2xl transition-all duration-300 flex flex-col justify-between ${
                            member.isOverloaded ? 'border-amber-500/40 hover:border-amber-500/60' : 'border-white/10 hover:border-white/30'
                        }`}
                    >
                        {/* Overload Alert Ribbon */}
                        {member.isOverloaded && (
                            <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500/30 to-amber-600/10 border-b border-l border-amber-500/30 px-3 py-1 rounded-bl-xl text-[10px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                                <AlertTriangle size={11} />
                                <span>Cần Điều Phối Leads</span>
                            </div>
                        )}

                        <div>
                            {/* Member Profile Header */}
                            <div className="flex items-center gap-4 mb-5">
                                <div className="relative shrink-0">
                                    <img src={member.avatar} alt={member.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-white/10 group-hover:border-yellow-500/50 transition-colors shadow-md" />
                                    <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-neutral-950 ${member.statusColor} shadow-sm`} title={member.status} />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">{member.name}</h3>
                                    <p className="text-xs text-yellow-500/90 font-medium">{member.role}</p>
                                    <span className="text-[11px] text-neutral-400 flex items-center gap-1 mt-1">
                                        <Globe size={11} className="text-neutral-500" />
                                        {member.location}
                                    </span>
                                </div>
                            </div>

                            {/* Contact Details */}
                            <div className="space-y-2 text-xs border-t border-b border-white/5 py-4 mb-4">
                                <div className="flex items-center justify-between text-neutral-400">
                                    <div className="flex items-center gap-2 truncate">
                                        <Mail size={13} className="text-neutral-500 shrink-0" />
                                        <a href={`mailto:${member.email}`} className="hover:text-white transition-colors truncate">{member.email}</a>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-neutral-400">
                                    <div className="flex items-center gap-2">
                                        <Phone size={13} className="text-neutral-500 shrink-0" />
                                        <a href={`tel:${member.phone}`} className="hover:text-white transition-colors">{member.phone}</a>
                                    </div>
                                </div>
                            </div>

                            {/* Performance KPI Metrics */}
                            <div className="grid grid-cols-3 gap-2 text-center text-xs mb-4">
                                <div className="bg-neutral-900/80 p-2.5 rounded-xl border border-white/5">
                                    <span className="text-neutral-500 block mb-1 text-[10px] uppercase font-semibold">Leads</span>
                                    <span className={`font-bold font-mono ${member.isOverloaded ? 'text-amber-400' : 'text-white'}`}>{member.leads}</span>
                                </div>
                                <div className="bg-neutral-900/80 p-2.5 rounded-xl border border-white/5">
                                    <span className="text-neutral-500 block mb-1 text-[10px] uppercase font-semibold">Doanh Số</span>
                                    <span className="font-bold text-emerald-400 font-mono">{member.salesCompleted}</span>
                                </div>
                                <div className="bg-neutral-900/80 p-2.5 rounded-xl border border-white/5">
                                    <span className="text-neutral-500 block mb-1 text-[10px] uppercase font-semibold">Win Rate</span>
                                    <span className="font-bold text-yellow-400 font-mono">{member.kpiWinRate}</span>
                                </div>
                            </div>

                            {/* Estimated Commission Box */}
                            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-3 flex items-center justify-between text-xs mb-4">
                                <span className="text-neutral-400 font-medium">Hoa hồng Q3 dự kiến:</span>
                                <span className="font-bold text-yellow-400 font-mono text-sm">{member.commission}</span>
                            </div>
                        </div>

                        {/* CEO Quick Action Buttons */}
                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                            <button
                                onClick={() => triggerToast(`Đã điều phối 2 Leads VIP mới cho ${member.name}!`)}
                                className="flex-1 py-2 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                            >
                                <Briefcase size={13} />
                                <span>Giao Lead</span>
                            </button>
                            <button
                                onClick={() => setSelectedMember(member)}
                                className="px-3 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-semibold rounded-xl transition-colors"
                                title="Xem chi tiết KPI"
                            >
                                <ArrowUpRight size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ==================== MODAL THÊM CHUYÊN VIÊN MỚI ==================== */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-neutral-950 border border-white/20 rounded-2xl p-6 md:p-8 max-w-md w-full relative shadow-2xl backdrop-blur-xl">
                        <button 
                            onClick={() => setIsAddModalOpen(false)}
                            className="absolute top-5 right-5 p-1 text-neutral-400 hover:text-white rounded-lg transition-colors"
                        >
                            <X size={18} />
                        </button>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400">
                                <UserPlus size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Thêm Chuyên Viên VIP Mới</h3>
                                <p className="text-xs text-neutral-400">Tạo hồ sơ Chuyên viên Tư vấn Khách hàng Siêu xe</p>
                            </div>
                        </div>

                        <form onSubmit={handleAddMemberSubmit} className="space-y-4 text-xs">
                            <div>
                                <label className="block text-neutral-400 font-semibold mb-1.5 uppercase tracking-wider">Họ và Tên Chuyên Viên</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Vd: Marcus Vance"
                                    value={newAdvisor.name}
                                    onChange={(e) => setNewAdvisor({ ...newAdvisor, name: e.target.value })}
                                    className="w-full bg-neutral-900 border border-white/10 text-white p-3 rounded-xl focus:outline-none focus:border-yellow-500/50"
                                />
                            </div>

                            <div>
                                <label className="block text-neutral-400 font-semibold mb-1.5 uppercase tracking-wider">Vị Trí Công Tác</label>
                                <select 
                                    value={newAdvisor.role}
                                    onChange={(e) => setNewAdvisor({ ...newAdvisor, role: e.target.value })}
                                    className="w-full bg-neutral-900 border border-white/10 text-white p-3 rounded-xl focus:outline-none focus:border-yellow-500/50"
                                >
                                    <option value="Senior Sales Advisor">Senior Sales Advisor</option>
                                    <option value="Global VIP Relationship Manager">Global VIP Relationship Manager</option>
                                    <option value="Head of Sales APAC">Head of Sales APAC</option>
                                    <option value="Middle East Regional Director">Middle East Regional Director</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-neutral-400 font-semibold mb-1.5 uppercase tracking-wider">Trụ Sở Làm Việc</label>
                                <select 
                                    value={newAdvisor.location}
                                    onChange={(e) => setNewAdvisor({ ...newAdvisor, location: e.target.value })}
                                    className="w-full bg-neutral-900 border border-white/10 text-white p-3 rounded-xl focus:outline-none focus:border-yellow-500/50"
                                >
                                    <option value="Monaco Office">Monaco Office</option>
                                    <option value="Ängelholm, Sweden">Ängelholm, Sweden</option>
                                    <option value="Dubai Showroom">Dubai Showroom</option>
                                    <option value="Singapore Office">Singapore Office</option>
                                    <option value="Beverly Hills, USA">Beverly Hills, USA</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-neutral-400 font-semibold mb-1.5 uppercase tracking-wider">Email Công Ty</label>
                                <input 
                                    type="email" 
                                    required
                                    placeholder="marcus.vance@koenigsegg.com"
                                    value={newAdvisor.email}
                                    onChange={(e) => setNewAdvisor({ ...newAdvisor, email: e.target.value })}
                                    className="w-full bg-neutral-900 border border-white/10 text-white p-3 rounded-xl focus:outline-none focus:border-yellow-500/50"
                                />
                            </div>

                            <div>
                                <label className="block text-neutral-400 font-semibold mb-1.5 uppercase tracking-wider">Số Điện Thoại Vùng</label>
                                <input 
                                    type="text" 
                                    placeholder="+377 98 97 00 22"
                                    value={newAdvisor.phone}
                                    onChange={(e) => setNewAdvisor({ ...newAdvisor, phone: e.target.value })}
                                    className="w-full bg-neutral-900 border border-white/10 text-white p-3 rounded-xl focus:outline-none focus:border-yellow-500/50"
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 font-semibold uppercase rounded-xl transition-colors"
                                >
                                    Hủy Bỏ
                                </button>
                                <button 
                                    type="submit"
                                    className="flex-1 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20"
                                >
                                    Xác Nhận Thêm
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ==================== MODAL XEM KPI DETAILED MEMBER ==================== */}
            {selectedMember && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-neutral-950 border border-white/20 rounded-2xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl backdrop-blur-xl">
                        <button 
                            onClick={() => setSelectedMember(null)}
                            className="absolute top-5 right-5 p-1 text-neutral-400 hover:text-white rounded-lg transition-colors"
                        >
                            <X size={18} />
                        </button>

                        <div className="flex items-center gap-4 mb-6">
                            <img src={selectedMember.avatar} alt={selectedMember.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-yellow-500/40 shadow-lg" />
                            <div>
                                <h3 className="text-xl font-bold text-white">{selectedMember.name}</h3>
                                <p className="text-xs text-yellow-400 font-semibold">{selectedMember.role}</p>
                                <span className="text-xs text-neutral-400">{selectedMember.location}</span>
                            </div>
                        </div>

                        <div className="space-y-4 text-xs">
                            <div className="bg-neutral-900/90 border border-white/10 rounded-xl p-4 space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-neutral-500">Email:</span>
                                    <span className="font-mono text-white">{selectedMember.email}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-neutral-500">Điện thoại:</span>
                                    <span className="font-mono text-yellow-400">{selectedMember.phone}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-neutral-500">Trạng thái làm việc:</span>
                                    <span className="font-semibold text-emerald-400">{selectedMember.status}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-neutral-900 p-3.5 rounded-xl border border-white/5">
                                    <span className="text-neutral-500 block mb-1">Doanh Số Đã Chốt Q3</span>
                                    <span className="text-lg font-bold text-emerald-400 font-mono">{selectedMember.salesCompleted}</span>
                                </div>
                                <div className="bg-neutral-900 p-3.5 rounded-xl border border-white/5">
                                    <span className="text-neutral-500 block mb-1">Hoa Hồng Dự Kiến</span>
                                    <span className="text-lg font-bold text-yellow-400 font-mono">{selectedMember.commission}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                            <button
                                onClick={() => setSelectedMember(null)}
                                className="px-6 py-2.5 bg-yellow-500 text-black font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-colors"
                            >
                                Đóng Hồ Sơ
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
