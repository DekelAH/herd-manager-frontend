import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { resetMockData } from '../services/mockData';
import { showSuccessMsg } from '../services/event-bus.service';

export function About() {
    const { language } = useLanguage();
    
    function handleResetData() {
        if (confirm(t('about.resetConfirm', language))) {
            resetMockData();
            showSuccessMsg(t('about.resetSuccess', language));
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }
    }
    
    return (
        <div className="about-page">
            <div className="about-content">
                <h1>{t('about.title', language)}</h1>
                
                <section className="about-section">
                    <h2>{t('about.whatIs', language)}</h2>
                    <p>
                        {t('about.description', language)}
                    </p>
                </section>

                <section className="about-section">
                    <h2>{t('about.keyFeatures', language)}</h2>
                    <ul>
                        <li><strong>{t('about.sheepManagement', language)}</strong> {t('about.sheepManagementDesc', language)}</li>
                        <li><strong>{t('about.familyTrees', language)}</strong> {t('about.familyTreesDesc', language)}</li>
                        <li><strong>{t('about.intelligentMatching', language)}</strong> {t('about.intelligentMatchingDesc', language)}</li>
                        <li><strong>{t('about.statisticsDashboard', language)}</strong> {t('about.statisticsDashboardDesc', language)}</li>
                        <li><strong>{t('about.mobileFriendly', language)}</strong> {t('about.mobileFriendlyDesc', language)}</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>{t('about.benefits', language)}</h2>
                    <ul>
                        <li>{t('about.benefit1', language)}</li>
                        <li>{t('about.benefit2', language)}</li>
                        <li>{t('about.benefit3', language)}</li>
                        <li>{t('about.benefit4', language)}</li>
                        <li>{t('about.benefit5', language)}</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>{t('about.version', language)}</h2>
                    <p>{t('about.versionNumber', language)}</p>
                    <p><em>{t('about.versionNote', language)}</em></p>
                </section>

                <section className="about-section">
                    <h2>{t('about.demoData', language)}</h2>
                    <p>{t('about.resetDescription', language)}</p>
                    <button onClick={handleResetData} className="btn-reset">
                        {t('about.resetButton', language)}
                    </button>
                </section>

                <section className="about-section">
                    <h2>{t('about.contact', language)}</h2>
                    <p>{t('about.contactEmail', language)} <strong>info@sheeply.com</strong></p>
                </section>
            </div>
        </div>
    );
}