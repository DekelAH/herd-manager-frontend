import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { getSheep, addSheep, updateSheep, deleteSheep, searchSheep, filterSheep, calculateAge } from '../services/sheep.service';
import { SheepForm } from '../components/SheepForm';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import '../assets/style/Sheep.css';

export function Sheep() {
    const { language } = useLanguage();
    const [sheep, setSheep] = useState([]);
    const [filteredSheep, setFilteredSheep] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingSheep, setEditingSheep] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    useEffect(() => {
        loadSheep();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [sheep, activeFilter, searchQuery]);

    async function loadSheep() {
        setIsLoading(true);
        try {
            const data = await getSheep();
            setSheep(data);
        } catch (error) {
            showErrorMsg(t('sheep.failedToLoad', language));
        } finally {
            setIsLoading(false);
        }
    }

    async function applyFilters() {
        let filtered = [...sheep];

        // Apply search
        if (searchQuery) {
            filtered = filtered.filter(s => 
                s.tagNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                s.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Apply filter
        if (activeFilter !== 'all') {
            const today = new Date();
            switch (activeFilter) {
                case 'male':
                    filtered = filtered.filter(s => s.gender === 'male');
                    break;
                case 'female':
                    filtered = filtered.filter(s => s.gender === 'female');
                    break;
                case 'pregnant':
                    filtered = filtered.filter(s => s.isPregnant);
                    break;
                case 'lamb':
                    filtered = filtered.filter(s => {
                        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
                        return ageInMonths < 12;
                    });
                    break;
                case 'adult':
                    filtered = filtered.filter(s => {
                        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
                        return ageInMonths >= 12;
                    });
                    break;
            }
        }

        setFilteredSheep(filtered);
    }

    async function handleSaveSheep(sheepData) {
        try {
            if (editingSheep) {
                await updateSheep(editingSheep.id, sheepData);
                showSuccessMsg(t('sheep.sheepUpdated', language));
            } else {
                await addSheep(sheepData);
                showSuccessMsg(t('sheep.sheepAdded', language));
            }
            setShowForm(false);
            setEditingSheep(null);
            loadSheep();
        } catch (error) {
            showErrorMsg(error.message);
        }
    }

    function handleEdit(sheep) {
        setEditingSheep(sheep);
        setShowForm(true);
    }

    async function handleDelete(sheep) {
        if (!confirm(`${t('sheep.confirmDelete', language)} ${sheep.name}?`)) {
            return;
        }

        try {
            await deleteSheep(sheep.id);
            showSuccessMsg(t('sheep.sheepDeleted', language));
            loadSheep();
        } catch (error) {
            showErrorMsg(error.message);
        }
    }

    function handleCancelForm() {
        setShowForm(false);
        setEditingSheep(null);
    }

    function handleAddNew() {
        setEditingSheep(null);
        setShowForm(true);
    }

    if (showForm) {
        return (
            <div className="sheep-page">
                <SheepForm 
                    sheep={editingSheep}
                    onSave={handleSaveSheep}
                    onCancel={handleCancelForm}
                />
            </div>
        );
    }

    return (
        <div className="sheep-page">
            <div className="page-header">
                <div>
                    <h1>{t('sheep.management', language)}</h1>
                    <p className="page-subtitle">{t('sheep.manageHerd', language)}</p>
                </div>
                <button onClick={handleAddNew} className="btn-add">
                    {t('sheep.addSheep', language)}
                </button>
            </div>

            <div className="controls">
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder={t('sheep.searchByTag', language)}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filters">
                    <button 
                        className={activeFilter === 'all' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('all')}
                    >
                        {t('common.all', language)} ({sheep.length})
                    </button>
                    <button 
                        className={activeFilter === 'male' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('male')}
                    >
                        ♂ {t('sheep.male', language)} ({sheep.filter(s => s.gender === 'male').length})
                    </button>
                    <button 
                        className={activeFilter === 'female' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('female')}
                    >
                        ♀ {t('sheep.female', language)} ({sheep.filter(s => s.gender === 'female').length})
                    </button>
                    <button 
                        className={activeFilter === 'pregnant' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('pregnant')}
                    >
                        {t('sheep.pregnant', language)} ({sheep.filter(s => s.isPregnant).length})
                    </button>
                    <button 
                        className={activeFilter === 'lamb' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('lamb')}
                    >
                        {t('sheep.lambs', language)} ({sheep.filter(s => {
                            const ageInMonths = (new Date() - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
                            return ageInMonths < 12;
                        }).length})
                    </button>
                    <button 
                        className={activeFilter === 'adult' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('adult')}
                    >
                        {t('sheep.adults', language)} ({sheep.filter(s => {
                            const ageInMonths = (new Date() - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
                            return ageInMonths >= 12;
                        }).length})
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="loading-state">
                    <p>{t('sheep.loadingSheep', language)}</p>
                </div>
            ) : filteredSheep.length === 0 ? (
                <div className="empty-state">
                    {searchQuery || activeFilter !== 'all' ? (
                        <p>{t('sheep.noSheepFound', language)}</p>
                    ) : (
                        <>
                            <p>{t('sheep.noSheepYet', language)}</p>
                            <button onClick={handleAddNew} className="btn-primary">
                                {t('sheep.addFirstSheep', language)}
                            </button>
                        </>
                    )}
                </div>
            ) : (
                <div className="sheep-grid">
                    {filteredSheep.map(s => {
                        const ageInMonths = (new Date() - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
                        const isLamb = ageInMonths < 12;
                        
                        return (
                        <div key={s.id} className="sheep-card">
                            <Link to={`/sheep/${s.id}`} className="sheep-card-link">
                                <div className="sheep-card-header">
                                    <div className="name-with-badges">
                                        <h3>{s.name}</h3>
                                        {isLamb && <span className="lamb-badge" title={t('sheep.youngLamb', language)}>LAMB</span>}
                                        {s.isPregnant && <span className="pregnancy-icon" title={t('sheep.pregnant', language)}>PREG</span>}
                                    </div>
                                    <div className="badges-group">
                                        {s.fertility && (
                                            <span className={`fertility-badge-small ${s.fertility.toLowerCase()}`}>
                                                {s.fertility}
                                            </span>
                                        )}
                                        <span className={`health-badge ${s.healthStatus.replace(' ', '-')}`}>
                                            {s.healthStatus === 'healthy' ? t('form.healthy', language) : 
                                             s.healthStatus === 'needs attention' ? t('form.needsAttention', language) :
                                             t('form.sick', language)}
                                        </span>
                                    </div>
                                </div>
                                <div className="sheep-card-info">
                                    <p>
                                        <strong>{t('sheep.tag', language)}</strong>
                                        {s.tagNumber}
                                    </p>
                                    <p>
                                        <strong>{t('sheep.gender', language)}</strong>
                                        {s.gender === 'male' ? `♂ ${t('sheep.male', language)}` : `♀ ${t('sheep.female', language)}`}
                                    </p>
                                    <p>
                                        <strong>{t('sheep.age', language)}</strong>
                                        {calculateAge(s.birthDate)}
                                    </p>
                                    <p>
                                        <strong>{t('sheep.breed', language)}</strong>
                                        {s.breed}
                                    </p>
                                </div>
                            </Link>
                            <div className="sheep-card-actions">
                                <button onClick={() => handleEdit(s)} className="btn-edit">
                                    {t('common.edit', language)}
                                </button>
                                <button onClick={() => handleDelete(s)} className="btn-delete">
                                    {t('common.delete', language)}
                                </button>
                            </div>
                        </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}