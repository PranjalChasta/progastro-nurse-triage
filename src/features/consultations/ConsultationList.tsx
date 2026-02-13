import { Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ConsultationList() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-background">
            <div className="bg-gradient-to-r from-success to-success/70 text-white px-6 py-5 mb-6">
                <nav className="text-sm mb-2 opacity-80">
                    <span>{t('home')}</span> / <span className="font-semibold">{t('consultations')}</span>
                </nav>
                <h1 className="text-2xl font-semibold flex items-center">
                    <Users className="mr-3" size={24} />
                    {t('consultations')}
                </h1>
            </div>
            <div className="px-6">
                <div className="bg-card rounded-lg shadow-lg border border-border p-6">
                    <p className="text-body">Consultation list will be implemented here.</p>
                </div>
            </div>
        </div>
    );
}
