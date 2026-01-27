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
        notes: 'Strong and healthy, excellent genetics. Bought from neighbor Jacob for 800 shekels'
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
        notes: 'Main breeding ram. Cost 1200 shekels but worth it - produces strong lambs'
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
        notes: 'First baby from Bella and Max. Due soon - need to watch her closely'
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
        notes: 'Luna\'s twin brother. Strong ram, might sell him next year'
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
        notes: 'Got her from the market last spring. Good ewe'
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
        notes: 'Best ram I ever bought! Expensive but makes quality offspring'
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
        notes: 'Young and energetic. First breeding next season'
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
        notes: 'Limping on right front leg. Called vet - treating with antibiotics. Check daily'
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
        notes: 'Calm temperament, good with the flock. Kids can handle him safely'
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
        notes: 'Small but healthy. Born late in season'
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
        notes: 'Dark wool - can sell for good price. Beautiful coat'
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
        notes: 'Pregnant! Should lamb in about 2-3 weeks. Watch her closely'
    },
    {
        id: '13',
        tagNumber: 'SH013',
        name: 'Tiny',
        gender: 'female',
        birthDate: '2025-12-20',
        motherId: '1',
        fatherId: '6',
        weight: 15,
        breed: 'Assaf',
        fertility: 'AA',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'healthy',
        notes: 'Just born last month! Cute little lamb, bottle feeding twice daily'
    },
    {
        id: '14',
        tagNumber: 'SH014',
        name: 'Jumper',
        gender: 'male',
        birthDate: '2025-12-20',
        motherId: '1',
        fatherId: '6',
        weight: 18,
        breed: 'Assaf',
        fertility: 'AA',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'healthy',
        notes: 'Tiny\'s twin brother. Always jumping around! Strong and playful'
    },
    {
        id: '15',
        tagNumber: 'SH015',
        name: 'Patches',
        gender: 'female',
        birthDate: '2024-04-10',
        motherId: '5',
        fatherId: '9',
        weight: 45,
        breed: 'English Dorset',
        fertility: 'B+',
        isPregnant: false,
        pregnancyStartDate: null,
        healthStatus: 'needs attention',
        notes: 'Not eating well last 2 days. Keeping eye on her. Maybe worms?'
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
