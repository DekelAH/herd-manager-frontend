import api, { getErrorMessage } from './http.service';

const litterSizes = {
    'AA': 1.2,
    'B+': 2.0,
    'BB': 2.5,
};

export function getLitterSize(fertility) {
    return litterSizes[fertility] || 1.2;
}

function mapSheepFromBackend(sheep) {
    if (!sheep) return null;
    const { _id, mother, father, ...rest } = sheep;
    return {
        ...rest,
        id: _id || sheep.id,
        motherId: mother || null,
        fatherId: father || null,
    };
}

export async function getValidMatches(sheepId) {
    try {
        const { data } = await api.get(`/matching/${sheepId}`);
        const matches = data.data?.matches || data.data || [];

        return matches.map((match) => ({
            ...match,
            sheep: mapSheepFromBackend(match.sheep),
        }));
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function getBreedingStats() {
    try {
        const { data } = await api.get('/matching/stats');
        return data.data?.stats || data.data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}
