import { NavLink, useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../utils/translations";
import { getCurrentUser, logout } from "../services/auth.service";
import { showSuccessMsg } from "../services/event-bus.service";
import { GiSheep } from 'react-icons/gi';

export function AppHeader() {
    const navigate = useNavigate();
    const user = getCurrentUser();
    const { language, toggleLanguage } = useLanguage();

    async function handleLogout() {
        await logout();
        showSuccessMsg(t('auth.loggedOut', language));
        navigate('/login');
    }

    return (
        <header className="app-header">
            <div className="logo">
                <GiSheep className="logo-icon" />
                <span className="logo-text">Sheeply</span>
            </div>
            
            <nav className="main-nav">
                <NavLink 
                    to="/statistics" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    {t('nav.statistics', language)}
                </NavLink>
                <NavLink 
                    to="/sheep" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    {t('nav.sheep', language)}
                </NavLink>
                <NavLink 
                    to="/matching" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    {t('nav.matching', language)}
                </NavLink>
                <NavLink 
                    to="/about" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    {t('nav.about', language)}
                </NavLink>
            </nav>
            
            <div className="user-actions">
                <button 
                    className="btn-language-toggle" 
                    onClick={toggleLanguage}
                    title={language === 'he' ? 'Switch to English' : 'עבור לעברית'}
                >
                    {language === 'he' ? 'EN' : 'עב'}
                </button>
                {user && (
                    <>
                        <p className="greeting">{t('auth.welcomeBack', language)}, {user.username}</p>
                        <button className="btn-logout" onClick={handleLogout}>{t('nav.logout', language)}</button>
                    </>
                )}
            </div>
        </header>
    );
}