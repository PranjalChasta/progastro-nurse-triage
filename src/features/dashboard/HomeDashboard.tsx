import { Users, LogIn, PlayCircle, Clock, CheckCircle, Activity, TrendingUp, TrendingDown, Monitor } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import TopNavbar from '../../components/layout/TopNavbar';

interface StatCardProps {
    icon: React.ReactNode;
    number: number | string;
    label: string;
    variant: 'primary' | 'success' | 'warning' | 'info' | 'danger';
    trend?: {
        value: string;
        isPositive: boolean;
        label: string;
    };
    delay?: number;
}

function StatCard({ icon, number, label, variant, trend, delay = 0 }: StatCardProps) {
    const variantClasses = {
        primary: 'from-primary/20 to-primary/5',
        success: 'from-success/20 to-success/5',
        warning: 'from-warning/20 to-warning/5',
        info: 'from-info/20 to-info/5',
        danger: 'from-danger/20 to-danger/5',
    };

    const iconClasses = {
        primary: 'bg-primary',
        success: 'bg-success',
        warning: 'bg-warning',
        info: 'bg-info',
        danger: 'bg-danger',
    };

    const numberClasses = {
        primary: 'text-primary',
        success: 'text-success',
        warning: 'text-warning',
        info: 'text-info',
        danger: 'text-danger',
    };

    return (
        <div
            className={`bg-gradient-to-br ${variantClasses[variant]} rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in-up border border-border/50`}
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <p className="text-sm text-secondary uppercase tracking-wide mb-2">{label}</p>
                    <h3 className={`text-3xl font-bold ${numberClasses[variant]}`}>{number}</h3>
                </div>
                <div className={`${iconClasses[variant]} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    {icon}
                </div>
            </div>
            {trend && (
                <div className="flex items-center gap-1 text-sm">
                    {trend.isPositive ? (
                        <TrendingUp size={16} className="text-success" />
                    ) : (
                        <TrendingDown size={16} className="text-danger" />
                    )}
                    <span className={trend.isPositive ? 'text-success' : 'text-danger'}>
                        {trend.value}
                    </span>
                    <span className="text-secondary ml-1">{trend.label}</span>
                </div>
            )}
        </div>
    );
}

export default function HomeDashboard() {
    const { t } = useTranslation();
    const currentDate = new Date().toLocaleDateString('pt-PT', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
    const currentTime = new Date().toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit'
    });

    // Monthly procedures data
    const monthlyData = [
        { month: 'Jan', procedures: 18, target: 20 },
        { month: 'Feb', procedures: 15, target: 20 },
        { month: 'Mar', procedures: 12, target: 20 },
        { month: 'Apr', procedures: 9, target: 20 },
        { month: 'May', procedures: 7, target: 20 },
        { month: 'Jun', procedures: 16, target: 20 },
        { month: 'Jul', procedures: 14, target: 20 },
        { month: 'Aug', procedures: 15, target: 20 },
        { month: 'Sep', procedures: 18, target: 20 },
        { month: 'Oct', procedures: 20, target: 20 },
        { month: 'Nov', procedures: 19, target: 20 },
        { month: 'Dec', procedures: 22, target: 20 },
    ];

    // Procedure types distribution
    const procedureTypes = [
        { name: 'Colonoscopia', value: 45, color: '#7367f0' },
        { name: 'EDA', value: 30, color: '#ff9f43' },
        { name: 'Ecoendoscopia', value: 15, color: '#28c76f' },
        { name: 'CPRE', value: 10, color: '#00cfe8' },
    ];

    // Room utilization data
    const roomData = [
        { name: 'Sala 1', value: 85 },
        { name: 'Sala 2', value: 72 },
        { name: 'Sala 3', value: 68 },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Top Navbar */}
            <TopNavbar
                userName="Enfermeira Silva"
                userStatus="Disponível"
                cartCount={0}
                notificationCount={3}
            />

            <div className="px-6 pb-6 pt-10">
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <StatCard
                        icon={<Users size={24} />}
                        number="24"
                        label={t('totalToday')}
                        variant="info"
                        trend={{ value: '12%', isPositive: true, label: t('sinceLastMonth') || 'Since last month' }}
                        delay={0}
                    />
                    <StatCard
                        icon={<LogIn size={24} />}
                        number="5"
                        label={t('awaitingSignIn')}
                        variant="warning"
                        trend={{ value: '8%', isPositive: false, label: t('sinceLastMonth') || 'Since last month' }}
                        delay={100}
                    />
                    <StatCard
                        icon={<PlayCircle size={24} />}
                        number="3"
                        label={t('inProcedure')}
                        variant="primary"
                        delay={200}
                    />
                    <StatCard
                        icon={<CheckCircle size={24} />}
                        number="75.5%"
                        label={t('completionRate') || 'Completion Rate'}
                        variant="success"
                        trend={{ value: '5%', isPositive: true, label: t('sinceLastMonth') || 'Since last month' }}
                        delay={300}
                    />
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Monthly Procedures Chart */}
                    <div className="bg-card rounded-xl shadow-lg border border-border p-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-heading flex items-center">
                                <Activity className="mr-2" size={20} />
                                {t('monthlyProcedures') || 'Monthly Procedures'}
                            </h2>
                            <button className="text-sm text-primary hover:underline flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                                Sync
                            </button>
                        </div>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ebe9f1" />
                                <XAxis dataKey="month" stroke="#6e6b7b" style={{ fontSize: '12px' }} />
                                <YAxis stroke="#6e6b7b" style={{ fontSize: '12px' }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        border: '1px solid #ebe9f1',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                    }}
                                />
                                <Bar dataKey="procedures" fill="#7367f0" radius={[8, 8, 0, 0]} animationDuration={1000} />
                                <Bar dataKey="target" fill="#e0e0e0" radius={[8, 8, 0, 0]} animationDuration={1000} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Procedure Types Pie Chart */}
                    <div className="bg-card rounded-xl shadow-lg border border-border p-6 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-heading flex items-center">
                                <Activity className="mr-2" size={20} />
                                {t('procedureTypes') || 'Procedure Types'}
                            </h2>
                        </div>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={procedureTypes}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    animationBegin={0}
                                    animationDuration={1000}
                                >
                                    {procedureTypes.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        border: '1px solid #ebe9f1',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                    }}
                                />
                                <Legend
                                    verticalAlign="bottom"
                                    height={36}
                                    iconType="circle"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Room Utilization */}
                    <div className="bg-card rounded-xl shadow-lg border border-border p-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-heading flex items-center">
                                <Monitor className="mr-2" size={20} />
                                {t('roomUtilization') || 'Room Utilization'}
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {roomData.map((room, index) => (
                                <div key={room.name} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-heading">{room.name}</span>
                                        <span className="text-primary font-semibold">{room.value}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out"
                                            style={{
                                                width: `${room.value}%`,
                                                animationDelay: `${700 + index * 100}ms`
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity Card */}
                    <div className="bg-card rounded-xl shadow-lg border border-border p-6 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-heading flex items-center">
                                <Clock className="mr-2" size={20} />
                                {t('recentActivity') || 'Recent Activity'}
                            </h2>
                            <button className="text-sm text-primary hover:underline">
                                {t('viewAll') || 'View All'}
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors cursor-pointer">
                                <div className="w-2 h-2 rounded-full bg-success mt-2 animate-pulse"></div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-heading">Patient discharged</p>
                                    <p className="text-xs text-secondary">ALBERTO FERREIRA • 2 min ago</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors cursor-pointer">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 animate-pulse"></div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-heading">Procedure started</p>
                                    <p className="text-xs text-secondary">ANA SOFIA PEREIRA • 5 min ago</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors cursor-pointer">
                                <div className="w-2 h-2 rounded-full bg-warning mt-2 animate-pulse"></div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-heading">Sign-in completed</p>
                                    <p className="text-xs text-secondary">JOÃO SANTOS • 8 min ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
