// Mock Analytics Data for Koenigsegg CRM Executive Dashboard

export const monthlyRevenueData = [
    { month: 'T1', revenue: 4.8, target: 5.0 },
    { month: 'T2', revenue: 5.2, target: 5.0 },
    { month: 'T3', revenue: 6.5, target: 6.0 },
    { month: 'T4', revenue: 7.1, target: 7.0 },
    { month: 'T5', revenue: 6.8, target: 7.0 },
    { month: 'T6', revenue: 7.9, target: 7.5 },
    { month: 'T7 (YTD)', revenue: 7.5, target: 7.5 }
];

export const regionalPipelineData = [
    { region: 'Bắc Mỹ (Americas)', value: 51.4, percent: 40, deals: 13, color: '#f59e0b', barColor: 'bg-amber-500' },
    { region: 'Châu Âu (Europe)', value: 32.1, percent: 25, deals: 8, color: '#3b82f6', barColor: 'bg-blue-500' },
    { region: 'Châu Á - TBD (APAC)', value: 32.1, percent: 25, deals: 8, color: '#10b981', barColor: 'bg-emerald-500' },
    { region: 'Trung Đông (Middle East)', value: 12.9, percent: 10, deals: 3, color: '#a855f7', barColor: 'bg-purple-500' }
];

export const funnelStepsData = [
    { step: '1. Lead Đã Xác Minh', count: 225, percent: 100, color: 'bg-blue-500' },
    { step: '2. Lái Thử / Xem Xe', count: 95, percent: 42.2, color: 'bg-amber-500' },
    { step: '3. Đàm Phán Option', count: 54, percent: 24.0, color: 'bg-purple-500' },
    { step: '4. Đã Nhận Cọc (Win)', count: 32, percent: 14.2, color: 'bg-emerald-500' }
];

export const lostReasonsData = [
    { reason: 'Thời gian chờ giao xe dài (18-24 tháng)', count: 48, percent: 45, badgeColor: 'text-red-400 bg-red-500/10 border-red-500/30' },
    { reason: 'Đổi ý sang thương hiệu Hypercar khác', count: 32, percent: 30, badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/30' },
    { reason: 'Không thỏa thuận được Option Bespoke', count: 27, percent: 25, badgeColor: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30' }
];

export const salesLeaderboardData = [
    { 
        id: 1,
        name: 'Nguyễn Văn A', 
        role: 'Senior VIP Advisor', 
        dealsClosed: 9, 
        totalValue: '$32.4M', 
        winRate: '28.5%', 
        responseTime: '12 phút',
        badge: 'Top Performance',
        badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
    },
    { 
        id: 2,
        name: 'Trần Thị B', 
        role: 'Global VIP Manager', 
        dealsClosed: 8, 
        totalValue: '$27.8M', 
        winRate: '25.0%', 
        responseTime: '15 phút',
        badge: 'High Win-rate',
        badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    { 
        id: 3,
        name: 'Lê Hoàng C', 
        role: 'Head of APAC Sales', 
        dealsClosed: 7, 
        totalValue: '$25.2M', 
        winRate: '22.1%', 
        responseTime: '18 phút',
        badge: 'APAC Lead',
        badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
    },
    { 
        id: 4,
        name: 'Marcus Vance', 
        role: 'Americas Senior Rep', 
        dealsClosed: 6, 
        totalValue: '$21.9M', 
        winRate: '19.8%', 
        responseTime: '22 phút',
        badge: 'Rising Star',
        badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
    }
];
