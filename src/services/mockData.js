// Mock data for testing the Sheeply application
// This data will be stored in localStorage for persistence

export const initialSheepData = [
    {
        id: '1',
        tagNumber: 'SH001',
        name: 'Bella',
        gender: 'female',
        birthDate: '2022-03-15',
        motherId: null,
        fatherId: null,
        weight: 65,
        breed: 'Assaf',
        fertility: 'BB',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'healthy',
        notes: 'Strong and healthy, excellent genetics'
    },
    {
        id: '2',
        tagNumber: 'SH002',
        name: 'Max',
        gender: 'male',
        birthDate: '2021-11-20',
        motherId: null,
        fatherId: null,
        weight: 85,
        breed: 'French Dorset',
        fertility: 'BB',
        healthStatus: 'healthy',
        notes: 'Excellent breeding ram, superior genetics'
    },
    {
        id: '3',
        tagNumber: 'SH003',
        name: 'Luna',
        gender: 'female',
        birthDate: '2023-01-10',
        motherId: '1',
        fatherId: '2',
        weight: 52,
        breed: 'Assaf',
        fertility: 'B+',
        isPregnant: true,
        pregnancyStartDate: '2025-10-15',
        healthStatus: 'healthy',
        notes: 'First generation offspring, currently pregnant'
    },
    {
        id: '4',
        tagNumber: 'SH004',
        name: 'Rocky',
        gender: 'male',
        birthDate: '2023-01-10',
        motherId: '1',
        fatherId: '2',
        weight: 58,
        breed: 'Romano',
        fertility: 'B+',
        healthStatus: 'healthy',
        notes: 'Luna\'s twin brother, good genetics'
    },
    {
        id: '5',
        tagNumber: 'SH005',
        name: 'Daisy',
        gender: 'female',
        birthDate: '2022-05-08',
        motherId: null,
        fatherId: null,
        weight: 60,
        breed: 'English Dorset',
        fertility: 'B+',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'healthy',
        notes: 'Imported from neighboring farm'
    },
    {
        id: '6',
        tagNumber: 'SH006',
        name: 'Thunder',
        gender: 'male',
        birthDate: '2021-08-12',
        motherId: null,
        fatherId: null,
        weight: 90,
        breed: 'Afek',
        fertility: 'BB',
        healthStatus: 'healthy',
        notes: 'Purchased breeding ram, champion lineage with superior genetics'
    },
    {
        id: '7',
        tagNumber: 'SH007',
        name: 'Willow',
        gender: 'female',
        birthDate: '2023-03-22',
        motherId: '5',
        fatherId: '6',
        weight: 48,
        breed: 'Dropper',
        fertility: 'B+',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'healthy',
        notes: 'Young and energetic'
    },
    {
        id: '8',
        tagNumber: 'SH008',
        name: 'Rosie',
        gender: 'female',
        birthDate: '2022-09-14',
        motherId: null,
        fatherId: null,
        weight: 63,
        breed: 'French Slowfek',
        fertility: 'AA',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'needs attention',
        notes: 'Minor hoof issue, under treatment'
    },
    {
        id: '9',
        tagNumber: 'SH009',
        name: 'Duke',
        gender: 'male',
        birthDate: '2022-04-18',
        motherId: null,
        fatherId: null,
        weight: 80,
        breed: 'English Slowfek',
        fertility: 'BB',
        healthStatus: 'healthy',
        notes: 'Purchased breeding ram with excellent temperament and genetics'
    },
    {
        id: '10',
        tagNumber: 'SH010',
        name: 'Penny',
        gender: 'female',
        birthDate: '2023-06-05',
        motherId: '8',
        fatherId: '9',
        weight: 42,
        breed: 'Sherolle',
        fertility: 'AA',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'healthy',
        notes: 'Latest addition to the herd'
    },
    {
        id: '11',
        tagNumber: 'SH011',
        name: 'Shadow',
        gender: 'male',
        birthDate: '2023-02-28',
        motherId: '5',
        fatherId: '2',
        weight: 55,
        breed: 'Romano',
        fertility: 'BB',
        healthStatus: 'healthy',
        notes: 'Dark wool coloring, excellent genetics'
    },
    {
        id: '12',
        tagNumber: 'SH012',
        name: 'Clover',
        gender: 'female',
        birthDate: '2022-12-10',
        motherId: null,
        fatherId: null,
        weight: 58,
        breed: 'Assaf',
        fertility: 'BB',
        isPregnant: true,
        pregnancyStartDate: '2025-09-01',
        healthStatus: 'healthy',
        notes: 'Recently purchased, currently pregnant'
    }
];

// Breed options for dropdown
export const breedOptions = [
    'Afek',
    'Assaf',
    'Dropper',
    'English Dorset',
    'English Slowfek',
    'French Dorset',
    'French Slowfek',
    'Romano',
    'Sherolle'
];

// Fertility options
export const fertilityOptions = ['AA', 'B+', 'BB'];

export const initialUserData = {
    username: 'demo',
    password: 'demo123',
    email: 'demo@sheeply.com',
    farmName: 'Green Valley Farm'
};

// Helper function to initialize data in localStorage
export function initializeMockData() {
    if (!localStorage.getItem('sheeply_sheep')) {
        localStorage.setItem('sheeply_sheep', JSON.stringify(initialSheepData));
    }
    if (!localStorage.getItem('sheeply_user')) {
        localStorage.setItem('sheeply_user', JSON.stringify(initialUserData));
    }
}

// Helper function to reset data
export function resetMockData() {
    localStorage.setItem('sheeply_sheep', JSON.stringify(initialSheepData));
    localStorage.setItem('sheeply_user', JSON.stringify(initialUserData));
    localStorage.removeItem('sheeply_currentUser');
}
