import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { getSheep, calculatePregnancyDuration, isOverdue } from '../services/sheep.service';
import { breedOptions, fertilityOptions } from '../services/mockData';
import '../assets/style/SheepForm.css';

export function SheepForm({ sheep, onSave, onCancel }) {
    const { language } = useLanguage();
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
            <h2>{sheep ? t('form.editSheep', language) : t('form.addNewSheep', language)}</h2>
            
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="tagNumber">{t('form.tagNumber', language)} *</label>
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
                    <label htmlFor="name">{t('form.name', language)} *</label>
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
                    <label htmlFor="gender">{t('form.gender', language)} *</label>
                    <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="female">{t('sheep.female', language)}</option>
                        <option value="male">{t('sheep.male', language)}</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="birthDate">{t('form.birthDate', language)} *</label>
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
                    <label htmlFor="motherId">{t('form.mother', language)}</label>
                    <select
                        id="motherId"
                        name="motherId"
                        value={formData.motherId}
                        onChange={handleChange}
                    >
                        <option value="">-- {t('common.unknown', language)} --</option>
                        {females.map(s => (
                            <option key={s.id} value={s.id}>
                                {s.tagNumber} - {s.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="fatherId">{t('form.father', language)}</label>
                    <select
                        id="fatherId"
                        name="fatherId"
                        value={formData.fatherId}
                        onChange={handleChange}
                    >
                        <option value="">-- {t('common.unknown', language)} --</option>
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
                    <label htmlFor="weight">{t('form.weight', language)}</label>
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
                    <label htmlFor="breed">{t('form.breed', language)} *</label>
                    <select
                        id="breed"
                        name="breed"
                        value={formData.breed}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- {t('form.selectBreed', language)} --</option>
                        {breedOptions.map(breed => (
                            <option key={breed} value={breed}>{breed}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="fertility">{t('form.fertilityRating', language)} *</label>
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
                            ? t('form.femaleHint', language)
                            : t('form.maleHint', language)
                        }
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="healthStatus">{t('form.healthStatus', language)}</label>
                    <select
                        id="healthStatus"
                        name="healthStatus"
                        value={formData.healthStatus}
                        onChange={handleChange}
                    >
                        <option value="healthy">{t('form.healthy', language)}</option>
                        <option value="needs attention">{t('form.needsAttention', language)}</option>
                        <option value="sick">{t('form.sick', language)}</option>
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
                            <span>{t('form.pregnant', language)}</span>
                        </label>
                    </div>

                    {formData.isPregnant && (
                        <div className="pregnancy-details">
                            <div className="form-group">
                                <label htmlFor="pregnancyStartDate">{t('form.pregnancyStartDate', language)}</label>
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
                                    <p><strong>{t('sheep.duration', language)}:</strong> {pregnancyDuration.displayText}</p>
                                    <p><strong>{t('form.totalDays', language)}</strong> {pregnancyDuration.totalDays}</p>
                                    {overdue && (
                                        <p className="warning-text">{t('form.warningOverdue', language)}</p>
                                    )}
                                    {!overdue && pregnancyDuration.totalDays > 100 && (
                                        <p className="info-text">{t('form.dueSoon', language)}</p>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            <div className="form-group">
                <label htmlFor="notes">{t('sheep.notes', language)}</label>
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
                    {t('common.cancel', language)}
                </button>
                <button type="submit" className="btn-save">
                    {sheep ? t('form.updateSheep', language) : t('form.addSheep', language)}
                </button>
            </div>
        </form>
    );
}
