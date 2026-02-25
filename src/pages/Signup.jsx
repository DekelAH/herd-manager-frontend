import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { signup } from '../services/auth.service';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import logoImg from '../assets/images/logo.png';
import '../assets/style/Login.css';

export function Signup() {
    const { language } = useLanguage();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        farmName: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        
        // Validation
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            showErrorMsg(t('errors.fillAllFields', language));
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            showErrorMsg(t('auth.passwordsNoMatch', language));
            return;
        }

        if (formData.password.length < 6) {
            showErrorMsg(t('auth.passwordTooShort', language));
            return;
        }

        setIsLoading(true);
        try {
            const user = await signup(formData);
            showSuccessMsg(`${t('auth.welcomeToSheeply', language)}, ${user.username}!`);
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
                    <h1>{t('auth.joinSheeply', language)}</h1>
                    <p>{t('auth.startManaging', language)}</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="username">{t('auth.username', language)} *</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder={t('auth.chooseUsername', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">{t('auth.email', language)} *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder={t('auth.enterEmail', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="farmName">{t('auth.farmName', language)}</label>
                        <input
                            type="text"
                            id="farmName"
                            name="farmName"
                            value={formData.farmName}
                            onChange={handleChange}
                            placeholder={t('auth.farmNamePlaceholder', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">{t('auth.password', language)} *</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder={t('auth.passwordMinLength', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">{t('auth.confirmPassword', language)} *</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder={t('auth.reenterPassword', language)}
                            disabled={isLoading}
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn-primary btn-block"
                        disabled={isLoading}
                    >
                        {isLoading ? t('auth.creatingAccount', language) : t('auth.createAccount', language)}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>{t('auth.haveAccount', language)} <Link to="/login">{t('auth.login', language)}</Link></p>
                </div>
            </div>
        </div>
    );
}
