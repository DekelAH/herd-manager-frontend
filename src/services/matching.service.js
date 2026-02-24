import { getSheep, getSheepFamily } from './sheep.service';
import { t } from '../utils/translations';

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
    
    // Filter opposite gender, exclude pregnant females, and check minimum breeding age
    const oppositeGender = targetSheep.gender === 'male' ? 'female' : 'male';
    const today = new Date();
    const minAgeMonthsFemale = 16.8; // 1.4 years
    const minAgeMonthsMale = 19.2; // 1.6 years
    
    const potentialMatches = allSheep.filter(s => {
        if (s.gender !== oppositeGender || s.isPregnant) return false;
        
        // Check minimum breeding age
        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        const minAge = s.gender === 'female' ? minAgeMonthsFemale : minAgeMonthsMale;
        
        return ageInMonths >= minAge;
    });
    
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
    
    const language = localStorage.getItem('sheeply_language') || 'he';
    
    // Check if they are parent-child
    if (sheep1.motherId === sheep2.id || sheep1.fatherId === sheep2.id) {
        isCompatible = false;
        reasons.push(t('matchingReasons.blockedParentChild', language));
        score = 0;
    }
    
    if (sheep2.motherId === sheep1.id || sheep2.fatherId === sheep1.id) {
        isCompatible = false;
        reasons.push(t('matchingReasons.blockedParentChild', language));
        score = 0;
    }
    
    // Check if they are siblings (same mother OR same father)
    if (sheep1.motherId && sheep2.motherId && sheep1.motherId === sheep2.motherId) {
        isCompatible = false;
        reasons.push(t('matchingReasons.blockedSiblingsMother', language));
        score = 0;
    }
    
    if (sheep1.fatherId && sheep2.fatherId && sheep1.fatherId === sheep2.fatherId) {
        isCompatible = false;
        reasons.push(t('matchingReasons.blockedSiblingsFather', language));
        score = 0;
    }
    
    // Age considerations - check minimum breeding age
    const today = new Date();
    const age1 = today - new Date(sheep1.birthDate);
    const age2 = today - new Date(sheep2.birthDate);
    const ageInMonths1 = age1 / (1000 * 60 * 60 * 24 * 30);
    const ageInMonths2 = age2 / (1000 * 60 * 60 * 24 * 30);
    
    // Minimum breeding age: females 1.4 years (16.8 months), males 1.6 years (19.2 months)
    const minAgeMonthsFemale = 16.8;
    const minAgeMonthsMale = 19.2;
    
    const minAge1 = sheep1.gender === 'female' ? minAgeMonthsFemale : minAgeMonthsMale;
    const minAge2 = sheep2.gender === 'female' ? minAgeMonthsFemale : minAgeMonthsMale;
    
    // Block if below minimum breeding age
    if (ageInMonths1 < minAge1) {
        isCompatible = false;
        score = 0;
        reasons.push(`${sheep1.tagNumber} ${t('matchingReasons.warningTooYoung', language)}`);
    }
    
    if (ageInMonths2 < minAge2) {
        isCompatible = false;
        score = 0;
        reasons.push(`${sheep2.tagNumber} ${t('matchingReasons.warningTooYoung', language)}`);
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
        reasons.push(`${t('matchingReasons.bestGenetics', language)} ${expectedLitterSize} ${t('matchingReasons.lambsPerPregnancy', language)}`);
    } else if ((fertility1 === 'BB' && fertility2 === 'B+') || (fertility1 === 'B+' && fertility2 === 'BB')) {
        score += 25; // Increased bonus
        reasons.push(`${t('matchingReasons.veryGoodGenetics', language)} ${expectedLitterSize} ${t('matchingReasons.lambsPerPregnancy', language)}`);
    } else if (fertility1 === 'B+' && fertility2 === 'B+') {
        score += 18; // Increased bonus
        reasons.push(`${t('matchingReasons.goodGenetics', language)} ${expectedLitterSize} ${t('matchingReasons.lambsPerPregnancy', language)}`);
    } else if ((fertility1 === 'B+' && fertility2 === 'AA') || (fertility1 === 'AA' && fertility2 === 'B+')) {
        score += 8;
        reasons.push(`${t('matchingReasons.okGenetics', language)} ${expectedLitterSize} ${t('matchingReasons.lambsPerPregnancy', language)}`);
    } else if (fertility1 === 'AA' && fertility2 === 'AA') {
        score -= 15;
        reasons.push(`${t('matchingReasons.warningBasicGenetics', language)} ${expectedLitterSize} ${t('matchingReasons.lambsExpected', language)}`);
    }
    
    // Health considerations
    if (sheep1.healthStatus !== 'healthy') {
        score -= 15;
        reasons.push(`${sheep1.tagNumber} ${t('matchingReasons.warningHealthAttention', language)}`);
    }
    
    if (sheep2.healthStatus !== 'healthy') {
        score -= 15;
        reasons.push(`${sheep2.tagNumber} ${t('matchingReasons.warningHealthAttention', language)}`);
    }
    
    // Check if female is pregnant (should be filtered out, but double-check)
    if (sheep2.isPregnant) {
        isCompatible = false;
        score = 0;
        reasons.push(t('matchingReasons.blockedPregnant', language));
    }
    
    return {
        isCompatible,
        score: Math.max(0, score),
        reasons: reasons.length > 0 ? reasons : [t('matchingReasons.notRelated', language), t('matchingReasons.bothHealthy', language)],
        recommendation: getRecommendation(score, isCompatible, language),
        fertility1,
        fertility2,
        expectedLitterSize
    };
}

function getRecommendation(score, isCompatible, language) {
    if (!isCompatible) {
        return t('matchingReasons.doNotBreed', language);
    }
    if (score >= 90) {
        return t('matchingReasons.bestChoice', language);
    }
    if (score >= 70) {
        return t('matchingReasons.goodChoice', language);
    }
    if (score >= 50) {
        return t('matchingReasons.okChoice', language);
    }
    return t('matchingReasons.notRecommended', language);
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
    
    // Count breeding-age sheep (males: 1.6 years/19.2 months, females: 1.4 years/16.8 months, healthy)
    const today = new Date();
    const minAgeMonthsFemale = 16.8; // 1.4 years
    const minAgeMonthsMale = 19.2; // 1.6 years
    
    const breedingAgeMales = males.filter(s => {
        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        return ageInMonths >= minAgeMonthsMale && s.healthStatus === 'healthy';
    }).length;
    
    const breedingAgeFemales = females.filter(s => {
        const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        return ageInMonths >= minAgeMonthsFemale && s.healthStatus === 'healthy' && !s.isPregnant;
    }).length;
    
    // Calculate herd growth potential (based on litter sizes)
    const growthPotential = females.reduce((total, female) => {
        const ageInMonths = (today - new Date(female.birthDate)) / (1000 * 60 * 60 * 24 * 30);
        if (ageInMonths >= minAgeMonthsFemale && female.healthStatus === 'healthy' && !female.isPregnant) {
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
