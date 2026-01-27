import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { getSheep } from '../services/sheep.service';
import { getValidMatches } from '../services/matching.service';
import { showErrorMsg } from '../services/event-bus.service';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import '../assets/style/Matching.css';

export function Matching() {
    const { language } = useLanguage();
    const [sheep, setSheep] = useState([]);
    const [selectedSheep, setSelectedSheep] = useState(null);
    const [matches, setMatches] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        loadSheep();
    }, []);

    async function loadSheep() {
        try {
            const data = await getSheep();
            setSheep(data);
        } catch (error) {
            showErrorMsg(t('matching.failedToLoad', language));
        }
    }

    async function handleSheepSelect(e) {
        const sheepId = e.target.value;
        if (!sheepId) {
            setSelectedSheep(null);
            setMatches([]);
            return;
        }

        const selected = sheep.find(s => s.id === sheepId);
        setSelectedSheep(selected);
        
        setIsLoading(true);
        try {
            const matchData = await getValidMatches(sheepId);
            setMatches(matchData);
        } catch (error) {
            showErrorMsg(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    function getStatusClass(match) {
        if (!match.isCompatible) return 'status-forbidden';
        if (match.score >= 90) return 'status-excellent';
        if (match.score >= 70) return 'status-good';
        if (match.score >= 50) return 'status-fair';
        return 'status-poor';
    }

    // Unique color for each breed
    const BREED_COLOR_MAP = {
        'Afek': '#52B788',           // Primary green
        'Assaf': '#8B6F47',          // Accent brown
        'Dropper': '#3498db',        // Blue
        'English Dorset': '#e74c3c', // Red
        'English Slowfek': '#f39c12',// Orange
        'French Dorset': '#9b59b6',  // Purple
        'French Slowfek': '#1abc9c', // Teal
        'Romano': '#34495e',         // Dark grey
        'Sherolle': '#e67e22'        // Carrot orange
    };

    function getBreedColor(breedName) {
        return BREED_COLOR_MAP[breedName] || '#95a5a6'; // Default gray if breed not found
    }

    function calculateBreedComposition(breed1, breed2) {
        if (breed1 === breed2) {
            return [
                { name: breed1, value: 100, label: 'Purebred' }
            ];
        } else {
            return [
                { name: breed1, value: 50 },
                { name: breed2, value: 50 }
            ];
        }
    }

    return (
        <div className="matching-page">
            <h1>{t('matching.title', language)}</h1>
            <p className="page-subtitle">{t('matching.subtitle', language)}</p>

            <div className="matching-selector">
                <label htmlFor="sheep-select">{t('matching.selectSheep', language)}</label>
                <select 
                    id="sheep-select"
                    onChange={handleSheepSelect}
                    className="sheep-select"
                >
                    <option value="">-- {t('matching.chooseSheep', language)} --</option>
                    {sheep.map(s => (
                        <option key={s.id} value={s.id}>
                            {s.tagNumber} - {s.name} ({s.gender})
                        </option>
                    ))}
                </select>
            </div>

            {selectedSheep && (
                <div className="selected-sheep-card">
                    <h3>{t('matching.selected', language)} {selectedSheep.name}</h3>
                    <div className="sheep-info">
                        <span><strong>{t('matching.tag', language)}</strong> {selectedSheep.tagNumber}</span>
                        <span><strong>{t('matching.gender', language)}</strong> {selectedSheep.gender}</span>
                        {selectedSheep.fertility && (
                            <span><strong>{t('matching.fertility', language)}</strong> {selectedSheep.fertility}</span>
                        )}
                        <span><strong>{t('matching.breed', language)}</strong> {selectedSheep.breed}</span>
                        <span><strong>{t('matching.health', language)}</strong> {selectedSheep.healthStatus === 'healthy' ? t('form.healthy', language) : 
                         selectedSheep.healthStatus === 'needs attention' ? t('form.needsAttention', language) :
                         t('form.sick', language)}</span>
                    </div>
                </div>
            )}

            {isLoading && (
                <div className="loading-state">
                    <p>{t('matching.calculating', language)}</p>
                </div>
            )}

            {!isLoading && matches.length > 0 && (
                <div className="matches-section">
                    <h2>{t('matching.goodMatches', language)} ({matches.filter(m => m.isCompatible).length} {t('matching.found', language)})</h2>
                    
                    <div className="matches-grid">
                        {matches.filter(match => match.isCompatible).map(match => (
                            <div key={match.sheep.id} className={`match-card ${getStatusClass(match)}`}>
                                <div className="match-header">
                                    <h4>{match.sheep.name}</h4>
                                    <span className="match-badge">{match.recommendation}</span>
                                </div>
                                
                                <div className="match-details">
                                    <p><strong>{t('matching.tag', language)}</strong> {match.sheep.tagNumber}</p>
                                    <p><strong>{t('matching.breed', language)}</strong> {match.sheep.breed}</p>
                                    {match.fertility2 && (
                                        <p><strong>{t('matching.fertility', language)}</strong> <span className={`fertility-inline ${match.fertility2.toLowerCase()}`}>{match.fertility2}</span></p>
                                    )}
                                    {match.sheep.gender === 'female' && match.expectedLitterSize && (
                                        <p><strong>{t('matching.expectedLitter', language)}</strong> {match.expectedLitterSize} {t('matching.lambsPerPregnancy', language)}</p>
                                    )}
                                    <p><strong>{t('matching.health', language)}</strong> {match.sheep.healthStatus === 'healthy' ? t('form.healthy', language) : 
                                     match.sheep.healthStatus === 'needs attention' ? t('form.needsAttention', language) :
                                     t('form.sick', language)}</p>
                                    {match.isCompatible && (
                                        <p><strong>{t('matching.score', language)}</strong> {match.score}/100</p>
                                    )}
                                </div>

                                <div className="match-reasons">
                                    {match.reasons.map((reason, idx) => (
                                        <span key={idx} className="reason-tag">
                                            {reason}
                                        </span>
                                    ))}
                                </div>

                                <div className="breed-composition">
                                    <h5>{t('matching.expectedLambBreed', language)}</h5>
                                    {(() => {
                                        const composition = calculateBreedComposition(selectedSheep.breed, match.sheep.breed);
                                        const isPurebred = composition.length === 1;
                                        
                                        const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                            const RADIAN = Math.PI / 180;
                                            const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                                            const x = cx + radius * Math.cos(-midAngle * RADIAN);
                                            const y = cy + radius * Math.sin(-midAngle * RADIAN);
                                            
                                            return (
                                                <text 
                                                    x={x} 
                                                    y={y} 
                                                    fill="white" 
                                                    textAnchor="middle" 
                                                    dominantBaseline="central"
                                                    style={{ 
                                                        fontSize: '18px', 
                                                        fontWeight: 'bold',
                                                        textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                                                    }}
                                                >
                                                    {`${(percent * 100).toFixed(0)}%`}
                                                </text>
                                            );
                                        };
                                        
                                        return (
                                            <>
                                                <ResponsiveContainer width="100%" height={180}>
                                                    <PieChart>
                                                        <Pie
                                                            data={composition}
                                                            cx="50%"
                                                            cy="50%"
                                                            labelLine={false}
                                                            label={renderCustomLabel}
                                                            outerRadius={70}
                                                            innerRadius={0}
                                                            fill="#8884d8"
                                                            dataKey="value"
                                                            isAnimationActive={false}
                                                        >
                                                            {composition.map((entry, index) => (
                                                                <Cell 
                                                                    key={`cell-${index}`} 
                                                                    fill={getBreedColor(entry.name)} 
                                                                />
                                                            ))}
                                                        </Pie>
                                                    </PieChart>
                                                </ResponsiveContainer>
                                                <p className="breed-type">
                                                    {isPurebred ? (
                                                        <strong>{t('matching.purebred', language)} {composition[0].name}</strong>
                                                    ) : (
                                                        <strong>{t('matching.crossbreed', language)} {composition[0].name} × {composition[1].name}</strong>
                                                    )}
                                                </p>
                                            </>
                                        );
                                    })()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!isLoading && selectedSheep && matches.length === 0 && (
                <div className="empty-state">
                    <p>{t('matching.noMatches', language)}</p>
                    <ul style={{ textAlign: 'left', maxWidth: '400px', margin: '1rem auto' }}>
                        <li>{t('matching.tooYoung', language)}</li>
                        <li>{t('matching.alreadyPregnant', language)}</li>
                        <li>{t('matching.allRelated', language)}</li>
                        <li>{t('matching.wrongGender', language)}</li>
                    </ul>
                </div>
            )}
        </div>
    );
}
