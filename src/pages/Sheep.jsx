import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSheep, addSheep, updateSheep, deleteSheep, searchSheep, filterSheep, calculateAge } from '../services/sheep.service';
import { SheepForm } from '../components/SheepForm';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import '../assets/style/Sheep.css';

export function Sheep() {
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
            showErrorMsg('Failed to load sheep');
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
                showSuccessMsg('Sheep updated successfully');
            } else {
                await addSheep(sheepData);
                showSuccessMsg('Sheep added successfully');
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
        if (!confirm(`Are you sure you want to delete ${sheep.name}?`)) {
            return;
        }

        try {
            await deleteSheep(sheep.id);
            showSuccessMsg('Sheep deleted successfully');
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
                    <h1>Sheep Management</h1>
                    <p className="page-subtitle">Manage your herd</p>
                </div>
                <button onClick={handleAddNew} className="btn-add">
                    + Add Sheep
                </button>
            </div>

            <div className="controls">
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search by tag or name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filters">
                    <button 
                        className={activeFilter === 'all' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('all')}
                    >
                        All ({sheep.length})
                    </button>
                    <button 
                        className={activeFilter === 'male' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('male')}
                    >
                        Male
                    </button>
                    <button 
                        className={activeFilter === 'female' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('female')}
                    >
                        Female
                    </button>
                    <button 
                        className={activeFilter === 'pregnant' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('pregnant')}
                    >
                        Pregnant
                    </button>
                    <button 
                        className={activeFilter === 'lamb' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('lamb')}
                    >
                        Lambs
                    </button>
                    <button 
                        className={activeFilter === 'adult' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('adult')}
                    >
                        Adults
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="loading-state">
                    <p>Loading sheep...</p>
                </div>
            ) : filteredSheep.length === 0 ? (
                <div className="empty-state">
                    {searchQuery || activeFilter !== 'all' ? (
                        <p>No sheep found matching your criteria</p>
                    ) : (
                        <>
                            <p>No sheep in your herd yet</p>
                            <button onClick={handleAddNew} className="btn-primary">
                                Add Your First Sheep
                            </button>
                        </>
                    )}
                </div>
            ) : (
                <div className="sheep-grid">
                    {filteredSheep.map(s => (
                        <div key={s.id} className="sheep-card">
                            <Link to={`/sheep/${s.id}`} className="sheep-card-link">
                                <div className="sheep-card-header">
                                    <div className="name-with-badges">
                                        <h3>{s.name}</h3>
                                        {s.isPregnant && <span className="pregnancy-icon" title="Pregnant">PREG</span>}
                                    </div>
                                    <div className="badges-group">
                                        {s.fertility && (
                                            <span className={`fertility-badge-small ${s.fertility.toLowerCase()}`}>
                                                {s.fertility}
                                            </span>
                                        )}
                                        <span className={`health-badge ${s.healthStatus.replace(' ', '-')}`}>
                                            {s.healthStatus}
                                        </span>
                                    </div>
                                </div>
                                <div className="sheep-card-info">
                                    <p>
                                        <strong>Tag</strong>
                                        {s.tagNumber}
                                    </p>
                                    <p>
                                        <strong>Gender</strong>
                                        {s.gender === 'male' ? '♂ Male' : '♀ Female'}
                                    </p>
                                    <p>
                                        <strong>Age</strong>
                                        {calculateAge(s.birthDate)}
                                    </p>
                                    <p>
                                        <strong>Breed</strong>
                                        {s.breed}
                                    </p>
                                </div>
                            </Link>
                            <div className="sheep-card-actions">
                                <button onClick={() => handleEdit(s)} className="btn-edit">
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(s)} className="btn-delete">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}