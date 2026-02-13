import { Users, LogIn, PlayCircle, Clock, CheckCircle, AlertTriangle, Activity, RefreshCw, Printer, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';
import { showToast } from '../../lib/toast';

interface StatCardProps {
    icon: React.ReactNode;
    number: number;
    label: string;
    variant: 'primary' | 'success' | 'warning' | 'info' | 'danger';
}

function StatCard({ icon, number, label, variant }: StatCardProps) {
    const variantClasses = {
        primary: 'bg-primary/10',
        success: 'bg-success/10',
        warning: 'bg-warning/10',
        info: 'bg-info/10',
        danger: 'bg-danger/10',
    };

    const iconClasses = {
        primary: 'bg-primary text-white',
        success: 'bg-success text-white',
        warning: 'bg-warning text-white',
        info: 'bg-info text-white',
        danger: 'bg-danger text-white',
    };

    const numberClasses = {
        primary: 'text-primary',
        success: 'text-success',
        warning: 'text-warning',
        info: 'text-info',
        danger: 'text-danger',
    };

    return (
        <div className={`${variantClasses[variant]} rounded-lg p-5 flex items-center`}>
            <div className={`${iconClasses[variant]} w-12 h-12 rounded-lg flex items-center justify-center mr-4`}>
                {icon}
            </div>
            <div>
                <div className={`text-2xl font-bold ${numberClasses[variant]}`}>{number}</div>
                <div className="text-sm text-secondary">{label}</div>
            </div>
        </div>
    );
}

export default function NurseDashboard() {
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

    const handleDelete = (patientName: string) => {
        Swal.fire({
            title: t('areYouSure'),
            text: t('deleteWarning'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#7367f0',
            cancelButtonColor: '#ea5455',
            confirmButtonText: t('yesDeleteIt'),
            cancelButtonText: t('cancel'),
            customClass: {
                popup: 'rounded-lg',
                confirmButton: 'px-6 py-2.5 rounded-md font-semibold',
                cancelButton: 'px-6 py-2.5 rounded-md font-semibold'
            },
            buttonsStyling: true
        }).then((result) => {
            if (result.isConfirmed) {
                // Perform delete action here
                Swal.fire({
                    title: t('deleted'),
                    text: t('deleteSuccess'),
                    icon: 'success',
                    confirmButtonColor: '#28c76f',
                    confirmButtonText: t('ok'),
                    customClass: {
                        popup: 'rounded-lg',
                        confirmButton: 'px-6 py-2.5 rounded-md font-semibold'
                    }
                }).then(() => {
                    // Show toast after clicking OK on success dialog
                    showToast.success(t('recordDeleted'));
                });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                showToast.info(t('operationCancelled'));
            }
        });
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-gradient-to-r from-info to-info/70 text-white px-6 py-5 mb-6">
                <nav className="text-sm mb-2 opacity-80">
                    <span>{t('home')}</span> / <span className="font-semibold">{t('nurseDashboard')}</span>
                </nav>
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-semibold flex items-center">
                        <Activity className="mr-3" size={24} />
                        {t('nurseDashboard')} - {t('examDayDashboard')}
                    </h1>
                    <div className="flex items-center gap-3">
                        <span className="bg-danger/20 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                            <span className="w-2 h-2 bg-danger rounded-full mr-2 animate-pulse"></span>
                            LIVE
                        </span>
                        <span className="bg-white/20 px-3 py-1 rounded text-sm">
                            {currentDate} • {currentTime}
                        </span>
                    </div>
                </div>
            </div>

            <div className="px-6">
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
                    <StatCard
                        icon={<Users size={20} />}
                        number={24}
                        label={t('totalToday')}
                        variant="info"
                    />
                    <StatCard
                        icon={<LogIn size={20} />}
                        number={5}
                        label={t('awaitingSignIn')}
                        variant="warning"
                    />
                    <StatCard
                        icon={<PlayCircle size={20} />}
                        number={3}
                        label={t('inProcedure')}
                        variant="primary"
                    />
                    <StatCard
                        icon={<Clock size={20} />}
                        number={4}
                        label={t('recovery')}
                        variant="info"
                    />
                    <StatCard
                        icon={<CheckCircle size={20} />}
                        number={10}
                        label={t('discharged')}
                        variant="success"
                    />
                    <StatCard
                        icon={<AlertTriangle size={20} />}
                        number={2}
                        label={t('activeAlerts')}
                        variant="danger"
                    />
                </div>

                {/* Filter Card */}
                <div className="bg-card rounded-lg shadow-lg border border-border p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-heading mb-2">{t('room')}</label>
                            <select className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                                <option value="">{t('all')}</option>
                                <option>{t('room1')}</option>
                                <option>{t('room2')}</option>
                                <option>{t('room3')}</option>
                                <option>{t('recoveryRoom')}</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-heading mb-2">{t('workflowState')}</label>
                            <select className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                                <option value="">{t('all')}</option>
                                <option>{t('awaitingSignIn')}</option>
                                <option>{t('preProcedure')}</option>
                                <option>{t('inProcedure')}</option>
                                <option>{t('recovery')}</option>
                                <option>{t('discharged')}</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-heading mb-2">{t('examType')}</label>
                            <select className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                                <option value="">{t('all')}</option>
                                <option>{t('colonoscopy')}</option>
                                <option>{t('eda')}</option>
                                <option>{t('echoendoscopy')}</option>
                                <option>{t('cpre')}</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-heading mb-2">{t('alerts')}</label>
                            <select className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                                <option value="">{t('all')}</option>
                                <option>{t('withAlerts')}</option>
                                <option>{t('withoutAlerts')}</option>
                            </select>
                        </div>
                        <div className="lg:col-span-2">
                            <label className="block text-sm font-semibold text-heading mb-2">{t('search')}</label>
                            <input
                                type="text"
                                placeholder={t('searchPlaceholder')}
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    </div>
                </div>

                {/* Data Table Card */}
                <div className="bg-card rounded-lg shadow-lg border border-border mb-6">
                    <div className="px-6 py-4 border-b border-border flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-heading flex items-center">
                            <Activity className="mr-2" size={18} />
                            {t('nursingProcedures')}
                        </h2>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => showToast.success(t('toastSuccess'))}
                                className="px-3 py-1.5 bg-success text-white rounded-md hover:bg-success/90 transition text-xs font-semibold"
                            >
                                Success
                            </button>
                            <button
                                onClick={() => showToast.error(t('toastError'))}
                                className="px-3 py-1.5 bg-danger text-white rounded-md hover:bg-danger/90 transition text-xs font-semibold"
                            >
                                Error
                            </button>
                            <button
                                onClick={() => showToast.warning(t('toastWarning'))}
                                className="px-3 py-1.5 bg-warning text-white rounded-md hover:bg-warning/90 transition text-xs font-semibold"
                            >
                                Warning
                            </button>
                            <button
                                onClick={() => showToast.info(t('toastInfo'))}
                                className="px-3 py-1.5 bg-info text-white rounded-md hover:bg-info/90 transition text-xs font-semibold"
                            >
                                Info
                            </button>
                            <button
                                onClick={() => showToast.default(t('toastDefault'))}
                                className="px-3 py-1.5 bg-secondary text-white rounded-md hover:bg-secondary/90 transition text-xs font-semibold"
                            >
                                Default
                            </button>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-secondary">{t('autoRefresh')}: 30s</span>
                            <button className="px-4 py-2 border border-info text-info rounded-md hover:bg-info/10 transition flex items-center text-sm">
                                <RefreshCw size={14} className="mr-2" />
                                {t('refresh')}
                            </button>
                            <button className="px-4 py-2 border border-primary text-primary rounded-md hover:bg-primary/10 transition flex items-center text-sm">
                                <Printer size={14} className="mr-2" />
                                {t('printList')}
                            </button>
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-border">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('time')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('room')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('patient')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('examType')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('workflow')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('status')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('duration')}</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-heading">{t('actions')}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-border hover:bg-info/5 cursor-pointer">
                                        <td className="py-3 px-4"><strong>08:00</strong></td>
                                        <td className="py-3 px-4">
                                            <span className="bg-primary/15 text-primary px-2 py-1 rounded text-sm font-semibold">{t('room1')}</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center">
                                                <div className="w-9 h-9 rounded-full bg-info/15 text-info flex items-center justify-center font-semibold text-sm mr-3">
                                                    AF
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-heading">ALBERTO FERREIRA DA SILVA</div>
                                                    <div className="text-sm text-secondary">#613682 • 76 {t('years')}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">{t('colonoscopy')}</td>
                                        <td className="py-3 px-4">
                                            <div className="flex gap-1">
                                                <span className="w-2.5 h-2.5 rounded-full bg-info animate-pulse"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="bg-warning/15 text-warning px-2 py-1 rounded-full text-sm font-semibold">
                                                {t('awaitingSignIn')}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 font-mono">--:--</td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-2">
                                                <button className="text-info hover:bg-info/10 p-2 rounded transition">
                                                    <LogIn size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete('ALBERTO FERREIRA DA SILVA')}
                                                    className="text-danger hover:bg-danger/10 p-2 rounded transition"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
