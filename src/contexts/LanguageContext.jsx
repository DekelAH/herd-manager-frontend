import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        // Get from localStorage or default to Hebrew
        const saved = localStorage.getItem('sheeply_language');
        return saved || 'he';
    });

    useEffect(() => {
        // Save to localStorage whenever language changes
        localStorage.setItem('sheeply_language', language);
        
        // Update HTML dir attribute
        document.documentElement.setAttribute('dir', language === 'he' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'he' ? 'en' : 'he');
    };

    const setLanguageDirect = (lang) => {
        if (lang === 'he' || lang === 'en') {
            setLanguage(lang);
        }
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage: setLanguageDirect }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
}
