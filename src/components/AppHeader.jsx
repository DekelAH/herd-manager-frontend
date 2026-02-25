import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../utils/translations";
import { getCurrentUser, logout } from "../services/auth.service";
import { showSuccessMsg } from "../services/event-bus.service";
import logoImg from '../assets/images/logo.png';

export function AppHeader() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = getCurrentUser();
    const { language, toggleLanguage } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    async function handleLogout() {
        await logout();
        showSuccessMsg(t('auth.loggedOut', language));
        navigate('/login');
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    // Close menu on route change
    useEffect(() => {
        closeMenu();
    }, [location.pathname]);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                closeMenu();
            }
        }
        if (menuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [menuOpen]);

    const navLinks = (
        <>
            <NavLink to="/statistics" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                {t('nav.statistics', language)}
            </NavLink>
            <NavLink to="/sheep" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                {t('nav.sheep', language)}
            </NavLink>
            <NavLink to="/matching" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                {t('nav.matching', language)}
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                {t('nav.about', language)}
            </NavLink>
        </>
    );

    return (
        <header className="app-header" ref={menuRef}>
            <div className="logo">
                <img src={logoImg} alt="Sheeply" className="logo-icon" />
                <span className="logo-text">Sheeply</span>
            </div>

            {/* Desktop nav */}
            <nav className="main-nav desktop-nav">
                {navLinks}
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
                <button
                    className="btn-hamburger"
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span className={`hamburger-icon ${menuOpen ? 'open' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>

            {/* Mobile dropdown nav */}
            <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
                {navLinks}
                {user && (
                    <button className="mobile-logout" onClick={() => { handleLogout(); closeMenu(); }}>
                        {t('nav.logout', language)}
                    </button>
                )}
            </nav>
        </header>
    );
}
