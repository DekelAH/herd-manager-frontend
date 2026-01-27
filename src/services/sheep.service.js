import { initializeMockData } from './mockData';
import { t } from '../utils/translations';

// Initialize data on first load
initializeMockData();

// Migrate old data to add missing fields
function migrateData() {
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    let needsUpdate = false;
    
    const migratedSheep = sheep.map(s => {
        if (!s.fertility) {
            needsUpdate = true;
            return {
                ...s,
                fertility: 'B+', // Default to B+ for existing sheep
                isPregnant: s.isPregnant || false,
                pregnancyStartDate: s.pregnancyStartDate || null
            };
        }
        return s;
    });
    
    if (needsUpdate) {
        localStorage.setItem('sheeply_sheep', JSON.stringify(migratedSheep));
    }
}

// Run migration
migrateData();

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Get all sheep
export async function getSheep() {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    return sheep;
}

// Get single sheep by ID
export async function getSheepById(id) {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    const found = sheep.find(s => s.id === id);
    if (!found) {
        const language = localStorage.getItem('sheeply_language') || 'he';
        throw new Error(t('errors.sheepNotFound', language));
    }
    return found;
}

// Add new sheep
export async function addSheep(sheepData) {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    
    // Check for duplicate tag number
    if (sheep.some(s => s.tagNumber === sheepData.tagNumber)) {
        const language = localStorage.getItem('sheeply_language') || 'he';
        throw new Error(t('errors.tagExists', language));
    }
    
    // Generate new ID
    const newId = String(Math.max(0, ...sheep.map(s => parseInt(s.id))) + 1);
    
    const newSheep = {
        ...sheepData,
        id: newId
    };
    
    sheep.push(newSheep);
    localStorage.setItem('sheeply_sheep', JSON.stringify(sheep));
    
    return newSheep;
}

// Update existing sheep
export async function updateSheep(id, sheepData) {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    
    const index = sheep.findIndex(s => s.id === id);
    if (index === -1) {
        const language = localStorage.getItem('sheeply_language') || 'he';
        throw new Error(t('errors.sheepNotFound', language));
    }
    
    // Check for duplicate tag number (excluding current sheep)
    if (sheep.some(s => s.id !== id && s.tagNumber === sheepData.tagNumber)) {
        const language = localStorage.getItem('sheeply_language') || 'he';
        throw new Error(t('errors.tagExists', language));
    }
    
    sheep[index] = {
        ...sheep[index],
        ...sheepData,
        id // Keep the same ID
    };
    
    localStorage.setItem('sheeply_sheep', JSON.stringify(sheep));
    
    return sheep[index];
}

// Delete sheep
export async function deleteSheep(id) {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    
    const language = localStorage.getItem('sheeply_language') || 'he';
    
    // Check if this sheep is a parent to any other sheep
    const hasOffspring = sheep.some(s => s.motherId === id || s.fatherId === id);
    if (hasOffspring) {
        throw new Error(t('errors.cannotDeleteWithOffspring', language));
    }
    
    const filtered = sheep.filter(s => s.id !== id);
    
    if (filtered.length === sheep.length) {
        throw new Error(t('errors.sheepNotFound', language));
    }
    
    localStorage.setItem('sheeply_sheep', JSON.stringify(filtered));
    
    return { success: true };
}

// Search sheep by tag number
export async function searchSheep(tagNumber) {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    return sheep.filter(s => 
        s.tagNumber.toLowerCase().includes(tagNumber.toLowerCase())
    );
}

// Filter sheep
export async function filterSheep(filters = {}) {
    await delay();
    let sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    
    if (filters.gender) {
        sheep = sheep.filter(s => s.gender === filters.gender);
    }
    
    if (filters.healthStatus) {
        sheep = sheep.filter(s => s.healthStatus === filters.healthStatus);
    }
    
    if (filters.breed) {
        sheep = sheep.filter(s => s.breed.toLowerCase().includes(filters.breed.toLowerCase()));
    }
    
    if (filters.ageGroup) {
        const today = new Date();
        sheep = sheep.filter(s => {
            const birthDate = new Date(s.birthDate);
            const ageInMonths = (today - birthDate) / (1000 * 60 * 60 * 24 * 30);
            
            if (filters.ageGroup === 'lamb') {
                return ageInMonths < 12;
            } else if (filters.ageGroup === 'adult') {
                return ageInMonths >= 12;
            }
            return true;
        });
    }
    
    return sheep;
}

// Get sheep's family members
export async function getSheepFamily(id) {
    await delay();
    const sheep = JSON.parse(localStorage.getItem('sheeply_sheep') || '[]');
    const target = sheep.find(s => s.id === id);
    
    if (!target) {
        throw new Error('Sheep not found');
    }
    
    const mother = target.motherId ? sheep.find(s => s.id === target.motherId) : null;
    const father = target.fatherId ? sheep.find(s => s.id === target.fatherId) : null;
    
    // Find siblings (same mother or father)
    const siblings = sheep.filter(s => 
        s.id !== id && (
            (target.motherId && s.motherId === target.motherId) ||
            (target.fatherId && s.fatherId === target.fatherId)
        )
    );
    
    // Find offspring (where this sheep is the parent)
    const offspring = sheep.filter(s => s.motherId === id || s.fatherId === id);
    
    return {
        sheep: target,
        mother,
        father,
        siblings,
        offspring
    };
}

// Calculate age in months
export function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    const ageInMonths = Math.floor((today - birth) / (1000 * 60 * 60 * 24 * 30));
    
    if (ageInMonths < 12) {
        return `${ageInMonths} months`;
    } else {
        const years = Math.floor(ageInMonths / 12);
        const months = ageInMonths % 12;
        return months > 0 ? `${years}y ${months}m` : `${years} years`;
    }
}

// Pregnancy calculations
export function calculatePregnancyDuration(startDate) {
    if (!startDate) return null;
    
    const today = new Date();
    const start = new Date(startDate);
    const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;
    
    return {
        totalDays: diffDays,
        weeks,
        days,
        displayText: days > 0 ? `${weeks} weeks, ${days} days` : `${weeks} weeks`
    };
}

export function calculateDueDate(startDate) {
    if (!startDate) return null;
    
    const start = new Date(startDate);
    const dueDate = new Date(start);
    dueDate.setDate(dueDate.getDate() + 147); // Average sheep gestation: 147 days
    
    return dueDate;
}

export function isOverdue(startDate) {
    if (!startDate) return false;
    
    const today = new Date();
    const start = new Date(startDate);
    const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    
    return diffDays > 150; // Overdue if > 150 days
}

export function getDaysUntilDue(startDate) {
    if (!startDate) return null;
    
    const dueDate = calculateDueDate(startDate);
    const today = new Date();
    const diffDays = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    
    return diffDays;
}
