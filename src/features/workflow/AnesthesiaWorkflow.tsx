import { Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AnesthesiaWorkflow() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-background">
            <div className="bg-gradient-to-r from-info to-info/70 text-white px-6 py-5 mb-6">
                <nav className="text-sm mb-2 opacity-80">
                    <span>{t('home')}</span> / <span className="font-semibold">{t('anesthesiology')}</span>
                </nav>
                <h1 className="text-2xl font-semibold flex items-center">
                    <Activity className="mr-3" size={24} />
                    {t('anesthesiology')}
                </h1>
            </div>
            <div className="px-6">
                <div className="bg-card rounded-lg shadow-lg border border-border p-6">
                    <p className="text-body">Anesthesia workflow (5 tabs) will be implemented here.</p>
                    <p className="text-sm text-secondary mt-2">
                        Avaliação, Sign-In, Monitorização Intra, Pós-Sedação
                    </p>
                </div>
            </div>
        </div>
    );
}
