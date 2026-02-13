import { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    Menu,
    X,
    Folder,
    Users,
    Clipboard,
    Activity,
    LogOut,
    Home,
    Wifi,
    WifiOff,
    Stethoscope,
    Heart
} from 'lucide-react';
import { useSignalR } from '../../hooks/useSignalR';

interface NavItem {
    nameKey: string;
    path: string;
    icon: React.ReactNode;
}

const navItems: NavItem[] = [
    { nameKey: 'home', path: '/dashboard/home', icon: <Home size={20} /> },
    { nameKey: 'nurseDashboard', path: '/dashboard/nurse', icon: <Heart size={20} /> },
    { nameKey: 'anesthesiaDashboard', path: '/dashboard/anesthesia', icon: <Stethoscope size={20} /> },
    { nameKey: 'episodes', path: '/episodes', icon: <Folder size={20} /> },
    { nameKey: 'consultations', path: '/consultations', icon: <Users size={20} /> },
    { nameKey: 'nurseWorkflow', path: '/workflow/nurse', icon: <Clipboard size={20} /> },
    { nameKey: 'anesthesiology', path: '/workflow/anesthesia', icon: <Activity size={20} /> },
];

export default function AppLayout() {
    const { t } = useTranslation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    // Initialize SignalR connection
    const { connection } = useSignalR();
    const isConnected = connection?.state === 'Connected';

    const isActive = (path: string) => location.pathname === path;

    const handleLogout = () => {
        // Clear token from localStorage
        localStorage.removeItem('token');

        // Redirect to login page
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar */}
            <aside
                className={`${sidebarOpen ? 'w-64' : 'w-20'
                    } bg-card border-r border-border transition-all duration-300 ease-in-out flex flex-col shadow-lg`}
            >
                {/* Logo & Toggle */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-border">
                    <div className={`flex items-center ${!sidebarOpen && 'justify-center w-full'}`}>
                        {sidebarOpen ? (
                            <div>
                                <h1 className="text-xl font-bold text-primary">Progastro</h1>
                                <p className="text-xs text-secondary">Nurse Triage</p>
                            </div>
                        ) : (
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-bold hover:opacity-90 transition cursor-pointer"
                                title="Open sidebar"
                            >
                                P
                            </button>
                        )}
                    </div>
                    {sidebarOpen && (
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="text-secondary hover:text-heading transition"
                            title="Close sidebar"
                        >
                            <X size={20} />
                        </button>
                    )}
                </div>

                {/* SignalR Status Indicator */}
                <div className={`px-4 py-2 border-b border-border ${!sidebarOpen && 'flex justify-center'}`}>
                    <div className="flex items-center gap-2">
                        {isConnected ? (
                            <>
                                <Wifi size={16} className="text-success animate-pulse" />
                                {sidebarOpen && <span className="text-xs text-success">{t('liveConnected')}</span>}
                            </>
                        ) : (
                            <>
                                <WifiOff size={16} className="text-danger" />
                                {sidebarOpen && <span className="text-xs text-danger">{t('disconnected')}</span>}
                            </>
                        )}
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-4 overflow-y-auto">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-all duration-200 ${isActive(item.path)
                                ? 'bg-primary text-white shadow-md'
                                : 'text-body hover:bg-primary/10 hover:text-primary'
                                }`}
                            title={!sidebarOpen ? t(item.nameKey) : undefined}
                        >
                            <span className={`${!sidebarOpen && 'mx-auto'}`}>{item.icon}</span>
                            {sidebarOpen && (
                                <span className="ml-3 font-medium animate-fadeIn">{t(item.nameKey)}</span>
                            )}
                        </Link>
                    ))}
                </nav>

                {/* User Section */}
                <div className="border-t border-border p-4">
                    <div className={`flex items-center ${!sidebarOpen && 'justify-center'}`}>
                        <div className="w-10 h-10 rounded-full bg-info/15 text-info flex items-center justify-center font-semibold">
                            EN
                        </div>
                        {sidebarOpen && (
                            <div className="ml-3 flex-1 animate-fadeIn">
                                <p className="text-sm font-semibold text-heading">{t('nurse')}</p>
                                <p className="text-xs text-secondary">{t('nurseRole')}</p>
                            </div>
                        )}
                    </div>
                    {sidebarOpen && (
                        <button
                            onClick={handleLogout}
                            className="mt-3 w-full flex items-center justify-center px-4 py-2 bg-danger/10 text-danger rounded-lg hover:bg-danger/20 transition"
                        >
                            <LogOut size={16} className="mr-2" />
                            {t('logout')}
                        </button>
                    )}
                </div>

                {/* Collapse Button */}
                {!sidebarOpen && (
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-4 text-secondary hover:text-primary transition border-t border-border"
                    >
                        <Menu size={20} className="mx-auto" />
                    </button>
                )}
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
}
