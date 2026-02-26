import api, { getErrorMessage } from './http.service';

// ── Field mapping: backend ↔ frontend ──

function mapFromBackend(sheep) {
    if (!sheep) return null;
    const { _id, mother, father, ...rest } = sheep;
    return {
        ...rest,
        id: _id || sheep.id,
        motherId: mother || null,
        fatherId: father || null,
    };
}

function mapToBackend(sheepData) {
    const { id, motherId, fatherId, ...rest } = sheepData;
    return {
        ...rest,
        mother: motherId || null,
        father: fatherId || null,
    };
}

// ── CRUD ──

export async function getSheep() {
    try {
        const { data } = await api.get('/sheep');
        const list = data.data?.sheep || data.data || [];
        return list.map(mapFromBackend);
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getSheepById(id) {
    try {
        const { data } = await api.get(`/sheep/${id}`);
        const sheep = data.data?.sheep || data.data;
        return mapFromBackend(sheep);
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function addSheep(sheepData) {
    try {
        const { data } = await api.post('/sheep', mapToBackend(sheepData));
        const sheep = data.data?.sheep || data.data;
        return mapFromBackend(sheep);
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function updateSheep(id, sheepData) {
    try {
        const { data } = await api.put(`/sheep/${id}`, mapToBackend(sheepData));
        const sheep = data.data?.sheep || data.data;
        return mapFromBackend(sheep);
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function deleteSheep(id) {
    try {
        await api.delete(`/sheep/${id}`);
        return { success: true };
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function searchSheep(tagNumber) {
    try {
        const { data } = await api.get('/sheep', { params: { search: tagNumber } });
        const list = data.data?.sheep || data.data || [];
        return list.map(mapFromBackend);
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function filterSheep(filters = {}) {
    try {
        const { data } = await api.get('/sheep', { params: filters });
        const list = data.data?.sheep || data.data || [];
        return list.map(mapFromBackend);
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getSheepFamily(id) {
    try {
        const { data } = await api.get(`/sheep/${id}/family`);
        const family = data.data;
        return {
            sheep: mapFromBackend(family.sheep),
            mother: mapFromBackend(family.mother),
            father: mapFromBackend(family.father),
            siblings: (family.siblings || []).map(mapFromBackend),
            offspring: (family.offspring || []).map(mapFromBackend),
        };
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

// ── Utility functions (client-side only) ──

export function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    const ageInMonths = Math.floor((today - birth) / (1000 * 60 * 60 * 24 * 30));

    if (ageInMonths < 12) {
        return `${ageInMonths} months`;
    }
    const years = Math.floor(ageInMonths / 12);
    const months = ageInMonths % 12;
    return months > 0 ? `${years}y ${months}m` : `${years} years`;
}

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
        displayText: days > 0 ? `${weeks} weeks, ${days} days` : `${weeks} weeks`,
    };
}

export function calculateDueDate(startDate) {
    if (!startDate) return null;
    const start = new Date(startDate);
    const dueDate = new Date(start);
    dueDate.setDate(dueDate.getDate() + 147);
    return dueDate;
}

export function isOverdue(startDate) {
    if (!startDate) return false;
    const diffDays = Math.floor((new Date() - new Date(startDate)) / (1000 * 60 * 60 * 24));
    return diffDays > 150;
}

export function getDaysUntilDue(startDate) {
    if (!startDate) return null;
    const dueDate = calculateDueDate(startDate);
    return Math.floor((dueDate - new Date()) / (1000 * 60 * 60 * 24));
}
