import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { getSheepFamily, deleteSheep, calculateAge, calculatePregnancyDuration, calculateDueDate, isOverdue } from '../services/sheep.service';
import { getLitterSize } from '../services/matching.service';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import '../assets/style/SheepDetails.css';

export function SheepDetails() {
    const { language } = useLanguage();
    const { id } = useParams();
    const navigate = useNavigate();
    const [family, setFamily] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadSheepFamily();
    }, [id]);

    async function loadSheepFamily() {
        setIsLoading(true);
        try {
            const data = await getSheepFamily(id);
            setFamily(data);
        } catch (error) {
            showErrorMsg(error.message);
            navigate('/sheep');
        } finally {
            setIsLoading(false);
        }
    }

    async function handleDelete() {
        if (!confirm(`${t('sheep.confirmDelete', language)} ${family.sheep.name}?`)) {
            return;
        }

        try {
            await deleteSheep(id);
            showSuccessMsg(t('sheep.sheepDeleted', language));
            navigate('/sheep');
        } catch (error) {
            showErrorMsg(error.message);
        }
    }

    if (isLoading) {
        return (
            <div className="loading-state">
                <p>{t('sheep.loadingDetails', language)}</p>
            </div>
        );
    }

    if (!family) {
        return null;
    }

    const sheep = family.sheep;

    return (
        <div className="sheep-details-page">
            <div className="page-actions">
                <Link to="/sheep" className="btn-back">← {t('sheep.backToSheep', language)}</Link>
                <div className="action-buttons">
                    <Link to={`/matching`} className="btn-secondary">{t('sheep.findMatch', language)}</Link>
                    <button onClick={handleDelete} className="btn-delete">{t('common.delete', language)}</button>
                </div>
            </div>

            <div className="sheep-main-card">
                <div className="sheep-header">
                    <div>
                        <h1>{sheep.name}</h1>
                        <p className="tag-number">{t('sheep.tag', language)}: {sheep.tagNumber}</p>
                    </div>
                    <span className={`health-badge ${sheep.healthStatus.replace(' ', '-')}`}>
                        {sheep.healthStatus === 'healthy' ? t('form.healthy', language) : 
                         sheep.healthStatus === 'needs attention' ? t('form.needsAttention', language) :
                         t('form.sick', language)}
                    </span>
                </div>

                <div className="sheep-info-grid">
                    <div className="info-item">
                        <span className="label">{t('sheep.gender', language)}</span>
                        <span className="value">{sheep.gender === 'male' ? `♂ ${t('sheep.male', language)}` : `♀ ${t('sheep.female', language)}`}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">{t('sheep.age', language)}</span>
                        <span className="value">{calculateAge(sheep.birthDate)}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">{t('sheep.birthDate', language)}</span>
                        <span className="value">{new Date(sheep.birthDate).toLocaleDateString()}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">{t('sheep.breed', language)}</span>
                        <span className="value">{sheep.breed}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">{t('sheep.weight', language)}</span>
                        <span className="value">{sheep.weight} kg</span>
                    </div>
                    <div className="info-item">
                        <span className="label">{t('sheep.fertility', language)}</span>
                        <div className="fertility-with-info">
                            {sheep.fertility ? (
                                <>
                                    <span className={`fertility-badge-inline ${sheep.fertility.toLowerCase()}`}>
                                        {sheep.fertility}
                                    </span>
                                    {sheep.gender === 'female' && (
                                        <span className="litter-info">
                                            {t('sheep.avgLambs', language)} {getLitterSize(sheep.fertility)} {t('matching.lambsPerPregnancy', language)}
                                        </span>
                                    )}
                                </>
                            ) : (
                                <span className="value">{t('sheep.notSet', language)}</span>
                            )}
                        </div>
                    </div>
                </div>

                {sheep.gender === 'female' && sheep.isPregnant && (
                    <div className="pregnancy-info-box">
                        <h3>{t('sheep.pregnancyInfo', language)}</h3>
                        <div className="pregnancy-details-grid">
                            <div className="info-item">
                                <span className="label">{t('sheep.status', language)}</span>
                                <span className="value pregnancy-active">{t('sheep.pregnant', language)}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">{t('sheep.startDate', language)}</span>
                                <span className="value">{new Date(sheep.pregnancyStartDate).toLocaleDateString()}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">{t('sheep.duration', language)}</span>
                                <span className="value">{calculatePregnancyDuration(sheep.pregnancyStartDate).displayText}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">{t('sheep.expectedDueDate', language)}</span>
                                <span className="value">{calculateDueDate(sheep.pregnancyStartDate).toLocaleDateString()}</span>
                            </div>
                        </div>
                        {isOverdue(sheep.pregnancyStartDate) && (
                            <div className="pregnancy-warning">
                                {t('sheep.overdue', language)}
                            </div>
                        )}
                    </div>
                )}

                {sheep.notes && (
                    <div className="notes-section">
                        <h3>{t('sheep.notes', language)}</h3>
                        <p>{sheep.notes}</p>
                    </div>
                )}
            </div>

            <div className="family-section">
                <h2>{t('sheep.familyTree', language)}</h2>
                
                <div className="family-grid">
                    <div className="family-category">
                        <h3>{t('sheep.parents', language)}</h3>
                        {family.mother || family.father ? (
                            <div className="family-members">
                                {family.mother && (
                                    <Link to={`/sheep/${family.mother.id}`} className="family-card">
                                        <span className="family-role">{t('sheep.mother', language)}</span>
                                        <span className="family-name">{family.mother.name}</span>
                                        <span className="family-tag">{family.mother.tagNumber}</span>
                                    </Link>
                                )}
                                {family.father && (
                                    <Link to={`/sheep/${family.father.id}`} className="family-card">
                                        <span className="family-role">{t('sheep.father', language)}</span>
                                        <span className="family-name">{family.father.name}</span>
                                        <span className="family-tag">{family.father.tagNumber}</span>
                                    </Link>
                                )}
                            </div>
                        ) : (
                            <p className="no-family">{t('sheep.parentsUnknown', language)}</p>
                        )}
                    </div>

                    <div className="family-category">
                        <h3>{t('sheep.siblings', language)} ({family.siblings.length})</h3>
                        {family.siblings.length > 0 ? (
                            <div className="family-members">
                                {family.siblings.map(s => (
                                    <Link to={`/sheep/${s.id}`} key={s.id} className="family-card">
                                        <span className="family-name">{s.name}</span>
                                        <span className="family-tag">{s.tagNumber}</span>
                                        <span className="family-gender">{s.gender === 'male' ? '♂' : '♀'}</span>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="no-family">{t('sheep.noSiblings', language)}</p>
                        )}
                    </div>

                    <div className="family-category">
                        <h3>{t('sheep.offspring', language)} ({family.offspring.length})</h3>
                        {family.offspring.length > 0 ? (
                            <div className="family-members">
                                {family.offspring.map(s => (
                                    <Link to={`/sheep/${s.id}`} key={s.id} className="family-card">
                                        <span className="family-name">{s.name}</span>
                                        <span className="family-tag">{s.tagNumber}</span>
                                        <span className="family-gender">{s.gender === 'male' ? '♂' : '♀'}</span>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="no-family">{t('sheep.noOffspring', language)}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}