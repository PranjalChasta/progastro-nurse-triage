import { useTranslation } from 'react-i18next';

const FlagIcon = ({ code }: { code: string }) => {
    if (code === 'en') {
        // UK Flag
        return (
            <svg className="w-5 h-5 rounded-sm" viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
                <clipPath id="s-switcher">
                    <path d="M0,0 v30 h60 v-30 z" />
                </clipPath>
                <clipPath id="t-switcher">
                    <path d="M30,15 h30 v15 z v-15 h-30 z h-30 v15 z v-15 h30 z" />
                </clipPath>
                <g clipPath="url(#s-switcher)">
                    <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
                    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
                    <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t-switcher)" stroke="#C8102E" strokeWidth="4" />
                    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
                    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
                </g>
            </svg>
        );
    } else {
        // Portugal Flag
        return (
            <svg className="w-5 h-5 rounded-sm" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="400" fill="#FF0000" />
                <rect width="240" height="400" fill="#006600" />
                <circle cx="240" cy="200" r="80" fill="#FFFF00" stroke="#000" strokeWidth="3" />
                <path d="M 240 140 L 240 260" stroke="#000" strokeWidth="3" />
                <circle cx="240" cy="200" r="60" fill="none" stroke="#000" strokeWidth="3" />
            </svg>
        );
    }
};

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'pt' ? 'en' : 'pt';
        i18n.changeLanguage(newLang);
    };

    return (
        <button
            onClick={toggleLanguage}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105"
            title={i18n.language === 'pt' ? 'Switch to English' : 'Mudar para Português'}
        >
            <FlagIcon code={i18n.language} />
            <span className="font-semibold uppercase">{i18n.language}</span>
        </button>
    );
}
