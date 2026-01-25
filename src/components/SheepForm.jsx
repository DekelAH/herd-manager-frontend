import { useState, useEffect } from 'react';
import { getSheep, calculatePregnancyDuration, isOverdue } from '../services/sheep.service';
import { breedOptions, fertilityOptions } from '../services/mockData';
import '../assets/style/SheepForm.css';

export function SheepForm({ sheep, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        tagNumber: '',
        name: '',
        gender: 'female',
        birthDate: '',
        motherId: '',
        fatherId: '',
        weight: '',
        breed: '',
        fertility: 'B+',
        isPregnant: false,
        pregnancyStartDate: '',
        healthStatus: 'healthy',
        notes: ''
    });
    const [allSheep, setAllSheep] = useState([]);

    useEffect(() => {
        loadSheep();
        if (sheep) {
            setFormData({
                tagNumber: sheep.tagNumber || '',
                name: sheep.name || '',
                gender: sheep.gender || 'female',
                birthDate: sheep.birthDate || '',
                motherId: sheep.motherId || '',
                fatherId: sheep.fatherId || '',
                weight: sheep.weight || '',
                breed: sheep.breed || '',
                fertility: sheep.fertility || 'B+',
                isPregnant: sheep.isPregnant || false,
                pregnancyStartDate: sheep.pregnancyStartDate || '',
                healthStatus: sheep.healthStatus || 'healthy',
                notes: sheep.notes || ''
            });
        }
    }, [sheep]);

    async function loadSheep() {
        try {
            const data = await getSheep();
            setAllSheep(data);
        } catch (error) {
            console.error('Failed to load sheep:', error);
        }
    }

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        
        // Prepare data
        const sheepData = {
            ...formData,
            weight: formData.weight ? Number(formData.weight) : 0,
            motherId: formData.motherId || null,
            fatherId: formData.fatherId || null,
            isPregnant: formData.gender === 'female' ? formData.isPregnant : false,
            pregnancyStartDate: formData.gender === 'female' && formData.isPregnant ? formData.pregnancyStartDate : null
        };
        
        onSave(sheepData);
    }

    const males = allSheep.filter(s => s.gender === 'male' && s.id !== sheep?.id);
    const females = allSheep.filter(s => s.gender === 'female' && s.id !== sheep?.id);
    
    const pregnancyDuration = formData.isPregnant && formData.pregnancyStartDate 
        ? calculatePregnancyDuration(formData.pregnancyStartDate) 
        : null;
    const overdue = formData.isPregnant && formData.pregnancyStartDate 
        ? isOverdue(formData.pregnancyStartDate) 
        : false;

    return (
        <form onSubmit={handleSubmit} className="sheep-form">
            <h2>{sheep ? 'Edit Sheep' : 'Add New Sheep'}</h2>
            
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="tagNumber">Tag Number *</label>
                    <input
                        type="text"
                        id="tagNumber"
                        name="tagNumber"
                        value={formData.tagNumber}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="gender">Gender *</label>
                    <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="birthDate">Birth Date *</label>
                    <input
                        type="date"
                        id="birthDate"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="motherId">Mother</label>
                    <select
                        id="motherId"
                        name="motherId"
                        value={formData.motherId}
                        onChange={handleChange}
                    >
                        <option value="">-- Unknown --</option>
                        {females.map(s => (
                            <option key={s.id} value={s.id}>
                                {s.tagNumber} - {s.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="fatherId">Father</label>
                    <select
                        id="fatherId"
                        name="fatherId"
                        value={formData.fatherId}
                        onChange={handleChange}
                    >
                        <option value="">-- Unknown --</option>
                        {males.map(s => (
                            <option key={s.id} value={s.id}>
                                {s.tagNumber} - {s.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="weight">Weight (kg)</label>
                    <input
                        type="number"
                        id="weight"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        min="0"
                        step="0.1"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="breed">Breed *</label>
                    <select
                        id="breed"
                        name="breed"
                        value={formData.breed}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Breed --</option>
                        {breedOptions.map(breed => (
                            <option key={breed} value={breed}>{breed}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="fertility">Fertility Rating *</label>
                    <select
                        id="fertility"
                        name="fertility"
                        value={formData.fertility}
                        onChange={handleChange}
                        required
                    >
                        {fertilityOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                    <small className="field-hint">
                        {formData.gender === 'female' 
                            ? 'BB = Finest (2.5 lambs/pregnancy), B+ = Good (2.0 lambs), AA = Common (1.2 lambs)'
                            : 'BB = Finest, B+ = Good, AA = Common'
                        }
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="healthStatus">Health Status</label>
                    <select
                        id="healthStatus"
                        name="healthStatus"
                        value={formData.healthStatus}
                        onChange={handleChange}
                    >
                        <option value="healthy">Healthy</option>
                        <option value="needs attention">Needs Attention</option>
                        <option value="sick">Sick</option>
                    </select>
                </div>
            </div>

            {formData.gender === 'female' && (
                <>
                    <div className="form-group pregnancy-section">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="isPregnant"
                                checked={formData.isPregnant}
                                onChange={handleChange}
                            />
                            <span>Pregnant</span>
                        </label>
                    </div>

                    {formData.isPregnant && (
                        <div className="pregnancy-details">
                            <div className="form-group">
                                <label htmlFor="pregnancyStartDate">Pregnancy Start Date</label>
                                <input
                                    type="date"
                                    id="pregnancyStartDate"
                                    name="pregnancyStartDate"
                                    value={formData.pregnancyStartDate}
                                    onChange={handleChange}
                                />
                            </div>

                            {pregnancyDuration && (
                                <div className="pregnancy-info">
                                    <p><strong>Duration:</strong> {pregnancyDuration.displayText}</p>
                                    <p><strong>Total Days:</strong> {pregnancyDuration.totalDays}</p>
                                    {overdue && (
                                        <p className="warning-text">WARNING: Overdue - Expected gestation is 147 days</p>
                                    )}
                                    {!overdue && pregnancyDuration.totalDays > 100 && (
                                        <p className="info-text">Due soon - Expected around 147 days</p>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            <div className="form-group">
                <label htmlFor="notes">Notes</label>
                <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="4"
                ></textarea>
            </div>

            <div className="form-actions">
                <button type="button" onClick={onCancel} className="btn-cancel">
                    Cancel
                </button>
                <button type="submit" className="btn-save">
                    {sheep ? 'Update Sheep' : 'Add Sheep'}
                </button>
            </div>
        </form>
    );
}
