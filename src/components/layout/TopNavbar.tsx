import { Search, Bell, ShoppingCart, User, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

interface TopNavbarProps {
    userName?: string;
    userStatus?: string;
    cartCount?: number;
    notificationCount?: number;
}

export default function TopNavbar({
    userName = 'John Doe',
    userStatus = 'Available',
    cartCount = 6,
    notificationCount = 5
}: TopNavbarProps) {
    const { i18n } = useTranslation();
    const [showLanguageMenu, setShowLanguageMenu] = useState(false);

    const languages = [
        {
            code: 'en',
            name: 'English',
            shortName: 'EN',
            colors: ['#B22234', '#FFFFFF', '#3C3B6E'] // US flag colors
        },
        {
            code: 'pt',
            name: 'Português',
            shortName: 'PT',
            colors: ['#006600', '#FF0000', '#FFD700'] // Portugal flag colors
        },
    ];

    const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[1];

    const handleLanguageChange = (langCode: string) => {
        i18n.changeLanguage(langCode);
        setShowLanguageMenu(false);
    };

    const FlagIcon = ({ code }: { code: string }) => {
        if (code === 'en') {
            // UK Flag
            return (
                <svg className="w-6 h-6 rounded-sm" viewBox="0 0 45 30" xmlns="http://www.w3.org/2000/svg">
                    <clipPath id="s">
                        <path d="M0,0 v30 h60 v-30 z" />
                    </clipPath>
                    <clipPath id="t">
                        <path d="M30,15 h30 v15 z v-15 h-30 z h-30 v15 z v-15 h30 z" />
                    </clipPath>
                    <g clipPath="url(#s)">
                        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
                        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
                        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4" />
                        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
                        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
                    </g>
                </svg>
            );
        } else {
            // Portugal Flag
            return (
                <svg className="w-6 h-6 rounded-sm" viewBox="0 0 550 400" xmlns="http://www.w3.org/2000/svg">
                    <rect width="600" height="400" fill="#FF0000" />
                    <rect width="240" height="400" fill="#006600" />
                    <circle cx="240" cy="200" r="80" fill="#FFFF00" stroke="#000" strokeWidth="3" />
                    <path d="M 240 140 L 240 260" stroke="#000" strokeWidth="3" />
                    <circle cx="240" cy="200" r="60" fill="none" stroke="#000" strokeWidth="3" />
                </svg>
            );
        }
    };

    return (
        <div className="bg-white border-b border-border px-6 py-3 animate-fade-in">
            <div className="flex items-center justify-between">
                {/* Left side - Empty or can add breadcrumbs */}
                <div className="flex items-center gap-4">
                    {/* Can add breadcrumbs or other left-side content here */}
                </div>

                {/* Right side - Search, Cart, Notifications, Language, Profile */}
                <div className="flex items-center gap-4">

                    {/* Language Selector Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-body hover:text-primary transition rounded-lg hover:bg-primary/10"
                        >
                            <FlagIcon code={currentLanguage.code} />
                            <span className="font-medium">{currentLanguage.name}</span>
                            {/* <ChevronDown size={16} className={`transition-transform ${showLanguageMenu ? 'rotate-180' : ''}`} /> */}
                        </button>

                        {/* Dropdown Menu */}
                        {showLanguageMenu && (
                            <>
                                {/* Backdrop */}
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowLanguageMenu(false)}
                                ></div>

                                {/* Menu */}
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border z-20 py-2 animate-fade-in">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => handleLanguageChange(lang.code)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-primary/10 transition ${i18n.language === lang.code ? 'bg-primary/5 text-primary font-semibold' : 'text-body'
                                                }`}
                                        >
                                            <FlagIcon code={lang.code} />
                                            <span>{lang.name}</span>
                                            {i18n.language === lang.code && (
                                                <span className="ml-auto text-primary">✓</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Search */}
                    <button className="p-2 text-secondary hover:text-primary transition rounded-lg hover:bg-primary/10">
                        <Search size={20} />
                    </button>

                    {/* Cart with badge */}
                    {cartCount > 0 && (
                        <button className="relative p-2 text-secondary hover:text-primary transition rounded-lg hover:bg-primary/10">
                            <ShoppingCart size={20} />
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        </button>
                    )}

                    {/* Notifications with badge */}
                    <button className="relative p-2 text-secondary hover:text-primary transition rounded-lg hover:bg-primary/10">
                        <Bell size={20} />
                        {notificationCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                                {notificationCount}
                            </span>
                        )}
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center gap-3 pl-4 border-l border-border">
                        <div className="text-right">
                            <p className="text-sm font-semibold text-heading">{userName}</p>
                            <p className="text-xs text-success">{userStatus}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-semibold shadow-md cursor-pointer hover:scale-105 transition-transform">
                            <User size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
