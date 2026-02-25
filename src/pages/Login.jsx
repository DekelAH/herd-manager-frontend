import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { login } from '../services/auth.service';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import logoImg from '../assets/images/logo.png';
import '../assets/style/Login.css';

export function Login() {
    const { language } = useLanguage();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        
        if (!username || !password) {
            showErrorMsg(t('auth.fillAllFields', language));
            return;
        }

        setIsLoading(true);
        try {
            const user = await login(username, password);
            showSuccessMsg(`${t('auth.welcomeBack', language)}, ${user.username}!`);
            navigate('/statistics');
        } catch (error) {
            showErrorMsg(error.message);
        } finally {
setIsLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <img src={logoImg} alt="Sheeply" className="auth-logo" />
                    <h1>{t('auth.welcomeToSheeply', language)}</h1>
                    <p>{t('auth.manageHerd', language)}</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="username">{t('auth.username', language)}</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder={t('auth.enterUsername', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">{t('auth.password', language)}</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder={t('auth.enterPassword', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn-primary btn-block"
                        disabled={isLoading}
                    >
                        {isLoading ? t('auth.loggingIn', language) : t('auth.login', language)}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>{t('auth.noAccount', language)} <Link to="/signup">{t('auth.signup', language)}</Link></p>
                    <p className="demo-hint">{t('auth.demoHint', language)} <strong>demo</strong>, {t('auth.passwordHint', language)} <strong>demo123</strong></p>
                </div>
            </div>
        </div>
    );
}
