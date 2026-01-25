import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getSheepFamily, deleteSheep, calculateAge, calculatePregnancyDuration, calculateDueDate, isOverdue } from '../services/sheep.service';
import { getLitterSize } from '../services/matching.service';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import '../assets/style/SheepDetails.css';

export function SheepDetails() {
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
        if (!confirm(`Are you sure you want to delete ${family.sheep.name}?`)) {
            return;
        }

        try {
            await deleteSheep(id);
            showSuccessMsg('Sheep deleted successfully');
            navigate('/sheep');
        } catch (error) {
            showErrorMsg(error.message);
        }
    }

    if (isLoading) {
        return (
            <div className="loading-state">
                <p>Loading sheep details...</p>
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
                <Link to="/sheep" className="btn-back">← Back to Sheep</Link>
                <div className="action-buttons">
                    <Link to={`/matching`} className="btn-secondary">Find Match</Link>
                    <button onClick={handleDelete} className="btn-delete">Delete</button>
                </div>
            </div>

            <div className="sheep-main-card">
                <div className="sheep-header">
                    <div>
                        <h1>{sheep.name}</h1>
                        <p className="tag-number">Tag: {sheep.tagNumber}</p>
                    </div>
                    <span className={`health-badge ${sheep.healthStatus.replace(' ', '-')}`}>
                        {sheep.healthStatus}
                    </span>
                </div>

                <div className="sheep-info-grid">
                    <div className="info-item">
                        <span className="label">Gender</span>
                        <span className="value">{sheep.gender === 'male' ? '♂ Male' : '♀ Female'}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Age</span>
                        <span className="value">{calculateAge(sheep.birthDate)}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Birth Date</span>
                        <span className="value">{new Date(sheep.birthDate).toLocaleDateString()}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Breed</span>
                        <span className="value">{sheep.breed}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Weight</span>
                        <span className="value">{sheep.weight} kg</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Fertility</span>
                        <div className="fertility-with-info">
                            {sheep.fertility ? (
                                <>
                                    <span className={`fertility-badge-inline ${sheep.fertility.toLowerCase()}`}>
                                        {sheep.fertility}
                                    </span>
                                    {sheep.gender === 'female' && (
                                        <span className="litter-info">
                                            avg. {getLitterSize(sheep.fertility)} lambs/pregnancy
                                        </span>
                                    )}
                                </>
                            ) : (
                                <span className="value">Not set</span>
                            )}
                        </div>
                    </div>
                </div>

                {sheep.gender === 'female' && sheep.isPregnant && (
                    <div className="pregnancy-info-box">
                        <h3>Pregnancy Information</h3>
                        <div className="pregnancy-details-grid">
                            <div className="info-item">
                                <span className="label">Status</span>
                                <span className="value pregnancy-active">Pregnant</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Start Date</span>
                                <span className="value">{new Date(sheep.pregnancyStartDate).toLocaleDateString()}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Duration</span>
                                <span className="value">{calculatePregnancyDuration(sheep.pregnancyStartDate).displayText}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Expected Due Date</span>
                                <span className="value">{calculateDueDate(sheep.pregnancyStartDate).toLocaleDateString()}</span>
                            </div>
                        </div>
                        {isOverdue(sheep.pregnancyStartDate) && (
                            <div className="pregnancy-warning">
                                Warning: Pregnancy is overdue (expected: 147 days)
                            </div>
                        )}
                    </div>
                )}

                {sheep.notes && (
                    <div className="notes-section">
                        <h3>Notes</h3>
                        <p>{sheep.notes}</p>
                    </div>
                )}
            </div>

            <div className="family-section">
                <h2>Family Tree</h2>
                
                <div className="family-grid">
                    <div className="family-category">
                        <h3>Parents</h3>
                        {family.mother || family.father ? (
                            <div className="family-members">
                                {family.mother && (
                                    <Link to={`/sheep/${family.mother.id}`} className="family-card">
                                        <span className="family-role">Mother</span>
                                        <span className="family-name">{family.mother.name}</span>
                                        <span className="family-tag">{family.mother.tagNumber}</span>
                                    </Link>
                                )}
                                {family.father && (
                                    <Link to={`/sheep/${family.father.id}`} className="family-card">
                                        <span className="family-role">Father</span>
                                        <span className="family-name">{family.father.name}</span>
                                        <span className="family-tag">{family.father.tagNumber}</span>
                                    </Link>
                                )}
                            </div>
                        ) : (
                            <p className="no-family">Parents unknown</p>
                        )}
                    </div>

                    <div className="family-category">
                        <h3>Siblings ({family.siblings.length})</h3>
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
                            <p className="no-family">No siblings</p>
                        )}
                    </div>

                    <div className="family-category">
                        <h3>Offspring ({family.offspring.length})</h3>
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
                            <p className="no-family">No offspring</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}