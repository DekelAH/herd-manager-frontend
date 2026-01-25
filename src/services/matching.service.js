import { getSheep, getSheepFamily } from './sheep.service';

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Litter size by fertility rating (for females)
const litterSizes = {
    'AA': 1.2,
    'B+': 2.0,
    'BB': 2.5
};

// Get expected litter size for a female
export function getLitterSize(fertility) {
    return litterSizes[fertility] || 1.2;
}

// Get valid matches for a sheep
export async function getValidMatches(sheepId) {
    await delay();
    
    const allSheep = await getSheep();
    const targetSheep = allSheep.find(s => s.id === sheepId);
    
    if (!targetSheep) {
        throw new Error('Sheep not found');
    }
    
    // Get family information
    const family = await getSheepFamily(sheepId);
    
    // Filter opposite gender and exclude pregnant females
    const oppositeGender = targetSheep.gender === 'male' ? 'female' : 'male';
    const potentialMatches = allSheep.filter(s => 
        s.gender === oppositeGender && !s.isPregnant
    );
    
    // Check each potential match
    const matches = potentialMatches.map(sheep => {
        const compatibility = checkCompatibility(targetSheep, sheep, family, allSheep);
        return {
            sheep,
            ...compatibility
        };
    });
    
    // Sort by compatibility (compatible first, then by score)
    matches.sort((a, b) => {
        if (a.isCompatible !== b.isCompatible) {
            return b.isCompatible ? 1 : -1;
        }
        // Among compatible, prefer higher score
        return b.score - a.score;
    });
    
    return matches;
}

// Check compatibility between two sheep
function checkCompatibility(sheep1, sheep2, family, allSheep) {
    const reasons = [];
    let isCompatible = true;
    let score = 100;
    
    // Check if they are parent-child
    if (sheep1.motherId === sheep2.id || sheep1.fatherId === sheep2.id) {
        isCompatible = false;
        reasons.push('Parent relationship');
        score = 0;
    }
    
    if (sheep2.motherId === sheep1.id || sheep2.fatherId === sheep1.id) {
        isCompatible = false;
        reasons.push('Parent relationship');
        score = 0;
    }
    
    // Check if they are siblings (same mother OR same father)
    if (sheep1.motherId && sheep2.motherId && sheep1.motherId === sheep2.motherId) {
        isCompatible = false;
        reasons.push('Siblings (same mother)');
        score = 0;
    }
    
    if (sheep1.fatherId && sheep2.fatherId && sheep1.fatherId === sheep2.fatherId) {
        isCompatible = false;
        reasons.push('Siblings (same father)');
        score = 0;
    }
    
    // Age considerations (not blocking, but affects score)
    const age1 = new Date() - new Date(sheep1.birthDate);
    const age2 = new Date() - new Date(sheep2.birthDate);
    const ageInMonths1 = age1 / (1000 * 60 * 60 * 24 * 30);
    const ageInMonths2 = age2 / (1000 * 60 * 60 * 24 * 30);
    
    // Prefer sheep older than 12 months
    if (ageInMonths1 < 12) {
        score -= 20;
        reasons.push('Sheep 1 is young (under 1 year)');
    }
    
    if (ageInMonths2 < 12) {
        score -= 20;
        reasons.push('Sheep 2 is young (under 1 year)');
    }
    
    // Fertility considerations (BB = best, B+ = good, AA = common)
    const fertility1 = sheep1.fertility || 'AA';
    const fertility2 = sheep2.fertility || 'AA';
    
    // Determine female for litter size calculation
    const femaleSheep = sheep1.gender === 'female' ? sheep1 : sheep2;
    const femaleFertility = femaleSheep.fertility || 'AA';
    const expectedLitterSize = getLitterSize(femaleFertility);
    
    if (fertility1 === 'BB' && fertility2 === 'BB') {
        score += 30; // Increased bonus for highest productivity
        reasons.push(`Excellent: BB × BB pairing (finest genetics, ${expectedLitterSize} lambs expected)`);
    } else if ((fertility1 === 'BB' && fertility2 === 'B+') || (fertility1 === 'B+' && fertility2 === 'BB')) {
        score += 25; // Increased bonus
        reasons.push(`Very good: BB × B+ pairing (${expectedLitterSize} lambs expected)`);
    } else if (fertility1 === 'B+' && fertility2 === 'B+') {
        score += 18; // Increased bonus
        reasons.push(`Good: B+ × B+ pairing (${expectedLitterSize} lambs expected)`);
    } else if ((fertility1 === 'B+' && fertility2 === 'AA') || (fertility1 === 'AA' && fertility2 === 'B+')) {
        score += 8;
        reasons.push(`Acceptable: B+ × AA pairing (${expectedLitterSize} lambs expected)`);
    } else if (fertility1 === 'AA' && fertility2 === 'AA') {
        score -= 15;
        reasons.push(`Avoid: AA × AA pairing (low productivity: ${expectedLitterSize} lambs expected)`);
    }
    
    // Health considerations
    if (sheep1.healthStatus !== 'healthy') {
        score -= 15;
        reasons.push(`${sheep1.name} health needs attention`);
    }
    
    if (sheep2.healthStatus !== 'healthy') {
        score -= 15;
        reasons.push(`${sheep2.name} health needs attention`);
    }
    
    // Check if female is pregnant (should be filtered out, but double-check)
    if (sheep2.isPregnant) {
        isCompatible = false;
        score = 0;
        reasons.push('Female is currently pregnant');
    }
    
    return {
        isCompatible,
        score: Math.max(0, score),
        reasons: reasons.length > 0 ? reasons : ['Good match'],
        recommendation: getRecommendation(score, isCompatible),
        fertility1,
        fertility2,
        expectedLitterSize
    };
}

function getRecommendation(score, isCompatible) {
    if (!isCompatible) {
        return 'Not Allowed';
    }
    if (score >= 90) {
        return 'Excellent Match';
    }
    if (score >= 70) {
        return 'Good Match';
    }
    if (score >= 50) {
        return 'Fair Match';
    }
    return 'Poor Match';
}

// Get breeding statistics
export async function getBreedingStats() {
    await delay();
    
    const allSheep = await getSheep();
    
    const males = allSheep.filter(s => s.gender === 'male');
    const females = allSheep.filter(s => s.gender === 'female');
    
    // Count sheep with offspring
    const malesWithOffspring = males.filter(m => 
        allSheep.some(s => s.fatherId === m.id)
    ).length;
    
    const femalesWithOffspring = females.filter(f => 
        allSheep.some(s => s.motherId === f.id)
    ).length;
    
    // Count breeding-age sheep (12+ months, healthy)
    const today = new Date();
    const breedingAgeMales = males.filter(s => {
        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        return ageInMonths >= 12 && s.healthStatus === 'healthy';
    }).length;
    
    const breedingAgeFemales = females.filter(s => {
        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        return ageInMonths >= 12 && s.healthStatus === 'healthy' && !s.isPregnant;
    }).length;
    
    // Calculate herd growth potential (based on litter sizes)
    const growthPotential = females.reduce((total, female) => {
        const ageInMonths = (today - new Date(female.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        if (ageInMonths >= 12 && female.healthStatus === 'healthy' && !female.isPregnant) {
            return total + getLitterSize(female.fertility || 'AA');
        }
        return total;
    }, 0);
    
    return {
        totalMales: males.length,
        totalFemales: females.length,
        malesWithOffspring,
        femalesWithOffspring,
        breedingAgeMales,
        breedingAgeFemales,
        totalPairs: breedingAgeMales * breedingAgeFemales,
        growthPotential: Math.round(growthPotential * 10) / 10
    };
}
