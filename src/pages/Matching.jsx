import { useState, useEffect } from 'react';
import { getSheep } from '../services/sheep.service';
import { getValidMatches } from '../services/matching.service';
import { showErrorMsg } from '../services/event-bus.service';
import '../assets/style/Matching.css';

export function Matching() {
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
            showErrorMsg('Failed to load sheep');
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

    return (
        <div className="matching-page">
            <h1>Intelligent Matching</h1>
            <p className="page-subtitle">Find the best breeding pairs while avoiding genetic issues</p>

            <div className="matching-selector">
                <label htmlFor="sheep-select">Select a sheep to find compatible mates:</label>
                <select 
                    id="sheep-select"
                    onChange={handleSheepSelect}
                    className="sheep-select"
                >
                    <option value="">-- Choose a sheep --</option>
                    {sheep.map(s => (
                        <option key={s.id} value={s.id}>
                            {s.tagNumber} - {s.name} ({s.gender})
                        </option>
                    ))}
                </select>
            </div>

            {selectedSheep && (
                <div className="selected-sheep-card">
                    <h3>Selected: {selectedSheep.name}</h3>
                    <div className="sheep-info">
                        <span><strong>Tag:</strong> {selectedSheep.tagNumber}</span>
                        <span><strong>Gender:</strong> {selectedSheep.gender}</span>
                        {selectedSheep.fertility && (
                            <span><strong>Fertility:</strong> {selectedSheep.fertility}</span>
                        )}
                        <span><strong>Breed:</strong> {selectedSheep.breed}</span>
                        <span><strong>Health:</strong> {selectedSheep.healthStatus}</span>
                    </div>
                </div>
            )}

            {isLoading && (
                <div className="loading-state">
                    <p>Calculating compatibility...</p>
                </div>
            )}

            {!isLoading && matches.length > 0 && (
                <div className="matches-section">
                    <h2>Compatible Mates ({matches.filter(m => m.isCompatible).length} found)</h2>
                    
                    <div className="matches-grid">
                        {matches.map(match => (
                            <div key={match.sheep.id} className={`match-card ${getStatusClass(match)}`}>
                                <div className="match-header">
                                    <h4>{match.sheep.name}</h4>
                                    <span className="match-badge">{match.recommendation}</span>
                                </div>
                                
                                <div className="match-details">
                                    <p><strong>Tag:</strong> {match.sheep.tagNumber}</p>
                                    <p><strong>Breed:</strong> {match.sheep.breed}</p>
                                    {match.fertility2 && (
                                        <p><strong>Fertility:</strong> <span className={`fertility-inline ${match.fertility2.toLowerCase()}`}>{match.fertility2}</span></p>
                                    )}
                                    {match.sheep.gender === 'female' && match.expectedLitterSize && (
                                        <p><strong>Expected Litter:</strong> {match.expectedLitterSize} lambs/pregnancy</p>
                                    )}
                                    <p><strong>Health:</strong> {match.sheep.healthStatus}</p>
                                    {match.isCompatible && (
                                        <p><strong>Score:</strong> {match.score}/100</p>
                                    )}
                                </div>

                                <div className="match-reasons">
                                    {match.reasons.map((reason, idx) => (
                                        <span key={idx} className="reason-tag">
                                            {reason}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!isLoading && selectedSheep && matches.length === 0 && (
                <div className="empty-state">
                    <p>No compatible mates found for this sheep.</p>
                </div>
            )}
        </div>
    );
}
