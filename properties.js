/**
 * True Market Value Estimator - Property Database and Valuation Rules
 */

// Base adjustment values derived from user spreadsheet
export const ADJUSTMENT_RULES = {
    glaRate: 165,             // $165 per sq ft of Gross Living Area
    acreageRate: 45500,       // $45,500 per acre
    privacyValue: 33000,      // $33,000 for Cul-de-sac/Privacy
    yearBuiltRate: 0.003,     // 0.3% of Comp Sale Price per year difference
    fullBathValue: 27500,     // $27,500 per full bath
    halfBathValue: 14500,     // $14,500 per half bath
    kitchenRate: 21000,       // $21,000 per quality point (e.g. 1.0 to 2.0)
    fireplaceValue: 19000,    // $19,000 per fireplace
    brickPatioValue: 15000,   // $15,000 per Brick/Slate patio
    woodDeckValue: 25000,     // $25,000 per Wood Deck
    energySavingRate: 80      // $80 per $1/month of energy savings
};

// Pre-defined database properties (especially 356 Shawn Pl and its comps)
export const PRESET_PROPERTIES = {
    "356 Shawn Pl": {
        address: "356 Shawn Pl",
        taxAssessment: 285000,
        inspectionDate: "3/14/2026",
        acres: 0.425,
        privacy: 1, // 0/1
        yearBuilt: 2000,
        bedrooms: 4,
        bathsFull: 3,
        bathsHalf: 1,
        gla: 3084,
        basementArea: 2, // Part-1, Full-2
        walkout: "B-WO", // Walkout status
        basementFinish: 1,
        heatingCooling: "A/C-Z",
        kitchen: 1.5,
        bathsRemodeled: 0,
        garageAttached: 2,
        garageDetached: 0,
        fireplaces: 1,
        patioConcrete: 0,
        patioBrick: 1,
        woodDeck: 0,
        porchOpen: 0,
        porchScreened: 0,
        porchEnclosed: 0,
        pool: 0,
        doubleGlazed: 0,
        energySavings: 350,
        features: "Theater",
        comparables: [
            {
                address: "9 Golden Valley Dr",
                originalListPrice: 1075000,
                finalListPrice: 1075000,
                salePrice: 1040000,
                closingDate: "06/06/25",
                daysOnMarket: 1,
                taxAssessment: 337000,
                inspectionDate: "2/18/2025",
                acres: 0.47,
                privacy: 0,
                yearBuilt: 2001,
                bedrooms: 4,
                bathsFull: 3,
                bathsHalf: 0,
                gla: 3231,
                basementArea: 2,
                walkout: "B-WO",
                basementFinish: 1,
                heatingCooling: "A/C-Z",
                kitchen: 1.5,
                bathsRemodeled: 0,
                garageAttached: 2,
                garageDetached: 0,
                fireplaces: 0,
                patioConcrete: 0,
                patioBrick: 1,
                woodDeck: 1,
                porchOpen: 0,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 0,
                energySavings: 350,
                features: ""
            },
            {
                address: "35 Timber Ridge Rd",
                originalListPrice: 865000,
                finalListPrice: 865000,
                salePrice: 910000,
                closingDate: "07/18/25",
                daysOnMarket: 12,
                taxAssessment: 261000,
                inspectionDate: "5/7/2025",
                acres: 0.126,
                privacy: 1,
                yearBuilt: 1999,
                bedrooms: 4,
                bathsFull: 3,
                bathsHalf: 1,
                gla: 2524,
                basementArea: 2,
                walkout: "B-WO",
                basementFinish: 1,
                heatingCooling: "A/C-Z",
                kitchen: 1.5,
                bathsRemodeled: 0,
                garageAttached: 2,
                garageDetached: 0,
                fireplaces: 1,
                patioConcrete: 0,
                patioBrick: 0,
                woodDeck: 1,
                porchOpen: 0,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 0,
                energySavings: 0,
                features: "Theater, Wet Bar"
            },
            {
                address: "7 Timber Ridge Rd",
                originalListPrice: 875000,
                finalListPrice: 875000,
                salePrice: 890000,
                closingDate: "01/10/25",
                daysOnMarket: 52,
                taxAssessment: 255400,
                inspectionDate: "9/25/2025",
                acres: 0.128,
                privacy: 0,
                yearBuilt: 1998,
                bedrooms: 4,
                bathsFull: 2,
                bathsHalf: 1,
                gla: 2668,
                basementArea: 2,
                walkout: "B-WO",
                basementFinish: 1,
                heatingCooling: "A/C-Z",
                kitchen: 1.0,
                bathsRemodeled: 0,
                garageAttached: 2,
                garageDetached: 0,
                fireplaces: 1,
                patioConcrete: 0,
                patioBrick: 1,
                woodDeck: 0,
                porchOpen: 0,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 0,
                energySavings: 0,
                features: ""
            }
        ]
    },
    "12 Whispering Pines Dr": {
        address: "12 Whispering Pines Dr",
        taxAssessment: 320000,
        inspectionDate: "4/20/2026",
        acres: 0.55,
        privacy: 1,
        yearBuilt: 2012,
        bedrooms: 5,
        bathsFull: 4,
        bathsHalf: 1,
        gla: 3850,
        basementArea: 2,
        walkout: "B-WO",
        basementFinish: 2,
        heatingCooling: "A/C-Z",
        kitchen: 2.0,
        bathsRemodeled: 1,
        garageAttached: 3,
        garageDetached: 0,
        fireplaces: 2,
        patioConcrete: 1,
        patioBrick: 0,
        woodDeck: 1,
        porchOpen: 1,
        porchScreened: 0,
        porchEnclosed: 0,
        pool: 1,
        doubleGlazed: 1,
        energySavings: 420,
        features: "Pool, Smart Solar",
        comparables: [
            {
                address: "15 Whispering Pines Dr",
                originalListPrice: 1350000,
                finalListPrice: 1320000,
                salePrice: 1300000,
                closingDate: "11/14/25",
                daysOnMarket: 22,
                taxAssessment: 310000,
                inspectionDate: "10/05/2025",
                acres: 0.50,
                privacy: 1,
                yearBuilt: 2010,
                bedrooms: 5,
                bathsFull: 4,
                bathsHalf: 0,
                gla: 3700,
                basementArea: 2,
                walkout: "B-WO",
                basementFinish: 2,
                heatingCooling: "A/C-Z",
                kitchen: 2.0,
                bathsRemodeled: 0,
                garageAttached: 3,
                garageDetached: 0,
                fireplaces: 1,
                patioConcrete: 1,
                patioBrick: 0,
                woodDeck: 1,
                porchOpen: 1,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 1,
                energySavings: 300,
                features: "Solar"
            },
            {
                address: "4 Hidden Creek Ln",
                originalListPrice: 1200000,
                finalListPrice: 1225000,
                salePrice: 1225000,
                closingDate: "02/28/26",
                daysOnMarket: 5,
                taxAssessment: 290000,
                inspectionDate: "1/15/2026",
                acres: 0.42,
                privacy: 0,
                yearBuilt: 2008,
                bedrooms: 4,
                bathsFull: 3,
                bathsHalf: 1,
                gla: 3400,
                basementArea: 2,
                walkout: "B-WO",
                basementFinish: 1,
                heatingCooling: "A/C-Z",
                kitchen: 1.5,
                bathsRemodeled: 0,
                garageAttached: 2,
                garageDetached: 0,
                fireplaces: 1,
                patioConcrete: 1,
                patioBrick: 0,
                woodDeck: 0,
                porchOpen: 1,
                porchScreened: 1,
                porchEnclosed: 0,
                pool: 1,
                doubleGlazed: 1,
                energySavings: 200,
                features: "Pool"
            },
            {
                address: "220 Riverview Crossing",
                originalListPrice: 1495000,
                finalListPrice: 1450000,
                salePrice: 1425000,
                closingDate: "08/19/25",
                daysOnMarket: 45,
                taxAssessment: 350000,
                inspectionDate: "7/10/2025",
                acres: 0.68,
                privacy: 1,
                yearBuilt: 2015,
                bedrooms: 5,
                bathsFull: 4,
                bathsHalf: 2,
                gla: 4200,
                basementArea: 2,
                walkout: "B-WO",
                basementFinish: 2,
                heatingCooling: "A/C-Z",
                kitchen: 2.0,
                bathsRemodeled: 1,
                garageAttached: 3,
                garageDetached: 0,
                fireplaces: 2,
                patioConcrete: 1,
                patioBrick: 1,
                woodDeck: 1,
                porchOpen: 1,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 1,
                doubleGlazed: 1,
                energySavings: 450,
                features: "Pool, River View"
            }
        ]
    },
    "84 Meadowbrook Ln": {
        address: "84 Meadowbrook Ln",
        taxAssessment: 195000,
        inspectionDate: "5/02/2026",
        acres: 0.28,
        privacy: 0,
        yearBuilt: 1974,
        bedrooms: 3,
        bathsFull: 2,
        bathsHalf: 0,
        gla: 1850,
        basementArea: 1, // Crawl/Part-1
        walkout: "None",
        basementFinish: 0,
        heatingCooling: "Forced Air",
        kitchen: 1.0,
        bathsRemodeled: 0,
        garageAttached: 1,
        garageDetached: 1,
        fireplaces: 0,
        patioConcrete: 1,
        patioBrick: 0,
        woodDeck: 1,
        porchOpen: 0,
        porchScreened: 0,
        porchEnclosed: 0,
        pool: 0,
        doubleGlazed: 0,
        energySavings: 50,
        features: "Workshop",
        comparables: [
            {
                address: "92 Meadowbrook Ln",
                originalListPrice: 420000,
                finalListPrice: 415000,
                salePrice: 410000,
                closingDate: "12/04/25",
                daysOnMarket: 18,
                taxAssessment: 190000,
                inspectionDate: "11/10/2025",
                acres: 0.25,
                privacy: 0,
                yearBuilt: 1972,
                bedrooms: 3,
                bathsFull: 2,
                bathsHalf: 0,
                gla: 1800,
                basementArea: 1,
                walkout: "None",
                basementFinish: 0,
                heatingCooling: "Forced Air",
                kitchen: 1.0,
                bathsRemodeled: 0,
                garageAttached: 1,
                garageDetached: 0,
                fireplaces: 0,
                patioConcrete: 1,
                patioBrick: 0,
                woodDeck: 0,
                porchOpen: 0,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 0,
                energySavings: 0,
                features: ""
            },
            {
                address: "105 Sycamore Rd",
                originalListPrice: 450000,
                finalListPrice: 460000,
                salePrice: 460000,
                closingDate: "03/15/26",
                daysOnMarket: 4,
                taxAssessment: 210000,
                inspectionDate: "2/12/2026",
                acres: 0.32,
                privacy: 1,
                yearBuilt: 1978,
                bedrooms: 4,
                bathsFull: 2,
                bathsHalf: 1,
                gla: 2100,
                basementArea: 1,
                walkout: "None",
                basementFinish: 0,
                heatingCooling: "Forced Air",
                kitchen: 1.5,
                bathsRemodeled: 1,
                garageAttached: 2,
                garageDetached: 0,
                fireplaces: 1,
                patioConcrete: 1,
                patioBrick: 0,
                woodDeck: 1,
                porchOpen: 0,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 1,
                energySavings: 150,
                features: "Remodeled Baths"
            },
            {
                address: "63 Valley View Rd",
                originalListPrice: 395000,
                finalListPrice: 395000,
                salePrice: 385000,
                closingDate: "09/22/25",
                daysOnMarket: 34,
                taxAssessment: 182000,
                inspectionDate: "8/15/2025",
                acres: 0.24,
                privacy: 0,
                yearBuilt: 1970,
                bedrooms: 3,
                bathsFull: 1,
                bathsHalf: 1,
                gla: 1650,
                basementArea: 1,
                walkout: "None",
                basementFinish: 0,
                heatingCooling: "Forced Air",
                kitchen: 1.0,
                bathsRemodeled: 0,
                garageAttached: 1,
                garageDetached: 0,
                fireplaces: 0,
                patioConcrete: 1,
                patioBrick: 0,
                woodDeck: 1,
                porchOpen: 0,
                porchScreened: 0,
                porchEnclosed: 0,
                pool: 0,
                doubleGlazed: 0,
                energySavings: 50,
                features: ""
            }
        ]
    }
};

/**
 * Generate a deterministic hash from a string to seed random parameters.
 * Allows reproducible calculations for any random custom address.
 */
function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
}

/**
 * Generates a realistic property specification and 3 comps deterministically
 * based on a user-provided custom address.
 */
export function generatePropertyForAddress(address) {
    // Normalise name
    const cleanAddress = address.trim().replace(/\s+/g, ' ');
    
    // Exact match search
    const matchingKey = Object.keys(PRESET_PROPERTIES).find(k => k.toLowerCase() === cleanAddress.toLowerCase());
    if (matchingKey) {
        return JSON.parse(JSON.stringify(PRESET_PROPERTIES[matchingKey]));
    }

    const seed = hashCode(cleanAddress);
    
    // Determine target size, age, values based on seed
    const isPremium = (seed % 10) > 7; // 20% chance of high-end property
    const yearBuilt = 1960 + (seed % 65); // 1960 to 2025
    const acres = 0.1 + ((seed % 90) / 100); // 0.1 to 1.0 acres
    const privacy = (seed % 3) === 0 ? 1 : 0; // 33% cul-de-sac
    
    // Living area (GLA)
    const baseGla = isPremium ? 3200 : 1500;
    const gla = baseGla + (seed % 1500); // 1500-3000 or 3200-4700
    
    // Rooms
    const bedrooms = 2 + (seed % 4); // 2 to 5 bedrooms
    const bathsFull = 1 + (seed % 3); // 1 to 3 full baths
    const bathsHalf = (seed % 2);     // 0 or 1 half bath
    
    // Kitchen grade: 1.0 (standard), 1.5 (updated), 2.0 (fully remodeled/luxury)
    const kitchenGrades = [1.0, 1.5, 2.0];
    const kitchen = kitchenGrades[seed % kitchenGrades.length];
    
    // Pricing bounds
    const basePricePerSqFt = isPremium ? 300 : 200;
    const estimatedValue = gla * basePricePerSqFt;
    const taxAssessment = Math.round((estimatedValue * 0.28) / 1000) * 1000;
    
    const fireplaces = seed % 2;
    const patioConcrete = (seed % 4) === 0 ? 1 : 0;
    const patioBrick = (seed % 3) === 0 ? 1 : 0;
    const woodDeck = (seed % 2) === 0 ? 1 : 0;
    const pool = isPremium && (seed % 2) === 0 ? 1 : 0;
    const energySavings = (seed % 4) * 100; // 0, 100, 200, 300
    
    // Build target object
    const targetProperty = {
        address: cleanAddress,
        taxAssessment,
        inspectionDate: new Date().toLocaleDateString('en-US'),
        acres: parseFloat(acres.toFixed(3)),
        privacy,
        yearBuilt,
        bedrooms,
        bathsFull,
        bathsHalf,
        gla,
        basementArea: gla > 2200 ? 2 : 1,
        walkout: gla > 2200 ? "B-WO" : "None",
        basementFinish: gla > 2200 ? 1 : 0,
        heatingCooling: "A/C-Z",
        kitchen,
        bathsRemodeled: (seed % 5) === 0 ? 1 : 0,
        garageAttached: 1 + (seed % 3),
        garageDetached: 0,
        fireplaces,
        patioConcrete,
        patioBrick,
        woodDeck,
        porchOpen: 1,
        porchScreened: 0,
        porchEnclosed: 0,
        pool,
        doubleGlazed: yearBuilt > 2000 ? 1 : 0,
        energySavings,
        features: pool ? "Inground Pool" : (isPremium ? "Theater Room" : "Hardwood Floors")
    };

    // Generate 3 comps
    const comps = [];
    const streetNames = ["Golden Valley Dr", "Timber Ridge Rd", "Oakwood Ln", "Pinehurst Blvd", "Meadowbrook Ln", "Whispering Pines Dr", "Hillside Ave", "Maple Court"];
    
    for (let i = 1; i <= 3; i++) {
        const compSeed = seed + (i * 12345);
        const compNo = 1 + (compSeed % 200);
        const compStreet = streetNames[(compSeed + i) % streetNames.length];
        const compAddress = `${compNo} ${compStreet}`;
        
        // Similar specs but slight variants
        const compAcres = parseFloat(Math.max(0.1, acres + ((compSeed % 20 - 10) / 100)).toFixed(3));
        const compPrivacy = (compSeed % 2) === 0 ? 1 : 0;
        const compYear = yearBuilt + (compSeed % 7 - 3); // within 3 years
        const compGla = Math.round(gla + (compSeed % 400 - 200)); // within 200 sqft
        const compBeds = Math.max(2, bedrooms + (compSeed % 3 - 1)); // within 1 bed
        const compBathsFull = Math.max(1, bathsFull + (compSeed % 3 - 1));
        const compBathsHalf = Math.max(0, bathsHalf + (compSeed % 2 - 1));
        const compKitchen = kitchenGrades[compSeed % kitchenGrades.length];
        
        // Sale price calculations
        // Compute variance relative to target value
        const priceVarianceRatio = 0.85 + ((compSeed % 30) / 100); // 85% to 115%
        const salePrice = Math.round((estimatedValue * priceVarianceRatio) / 5000) * 5000;
        const listPremium = 1.00 + ((compSeed % 6) / 100); // 100% to 105% of sales
        const originalListPrice = Math.round((salePrice * listPremium) / 5000) * 5000;
        const finalListPrice = Math.round(originalListPrice * (0.97 + ((compSeed % 5) / 100)) / 5000) * 5000;
        
        const compTaxAssessment = Math.round((salePrice * 0.28) / 1000) * 1000;
        const daysOnMarket = 1 + (compSeed % 60); // 1 to 60 days
        const compInspectionDate = new Date(Date.now() - (compSeed % 300 + 30) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US'); // closing dates in past year
        const closingDate = new Date(Date.now() - (compSeed % 200) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US');
        
        comps.push({
            address: compAddress,
            originalListPrice,
            finalListPrice,
            salePrice,
            closingDate,
            daysOnMarket,
            taxAssessment: compTaxAssessment,
            inspectionDate: compInspectionDate,
            acres: compAcres,
            privacy: compPrivacy,
            yearBuilt: compYear,
            bedrooms: compBeds,
            bathsFull: compBathsFull,
            bathsHalf: compBathsHalf,
            gla: compGla,
            basementArea: compGla > 2200 ? 2 : 1,
            walkout: compGla > 2200 ? "B-WO" : "None",
            basementFinish: compGla > 2200 ? 1 : 0,
            heatingCooling: "A/C-Z",
            kitchen: compKitchen,
            bathsRemodeled: (compSeed % 4) === 0 ? 1 : 0,
            garageAttached: Math.max(1, targetProperty.garageAttached + (compSeed % 3 - 1)),
            garageDetached: 0,
            fireplaces: (compSeed % 3) === 0 ? 0 : fireplaces,
            patioConcrete: (compSeed % 2) === 0 ? 1 : 0,
            patioBrick: (compSeed % 3) === 0 ? 0 : patioBrick,
            woodDeck: (compSeed % 4) === 0 ? 0 : woodDeck,
            porchOpen: 1,
            porchScreened: 0,
            porchEnclosed: 0,
            pool: isPremium && (compSeed % 3) === 0 ? 1 : 0,
            doubleGlazed: compYear > 2000 ? 1 : 0,
            energySavings: (compSeed % 3) === 0 ? 0 : energySavings,
            features: ""
        });
    }

    targetProperty.comparables = comps;
    return targetProperty;
}

/**
 * Calculates individual adjustments for a comp property compared to target.
 * Adds adjustments to turn COMPARABLE into TARGET.
 * Target minus Comp adjustments.
 * Note: If Target has a feature and Comp does not, we ADD value to Comp.
 * If Comp has a feature and Target does not, we SUBTRACT value from Comp.
 */
export function calculateCompAdjustments(target, comp) {
    const adj = {};

    // 1. Site Area (Acres)
    const acresDiff = target.acres - comp.acres;
    adj.acres = Math.round(acresDiff * ADJUSTMENT_RULES.acreageRate);

    // 2. Site-Privacy (0/1)
    const privacyDiff = target.privacy - comp.privacy;
    adj.privacy = privacyDiff * ADJUSTMENT_RULES.privacyValue;

    // 3. Year Built
    // Rate is 0.3% of Comp Sale Price per year difference.
    // Target - Comp.
    const yearDiff = target.yearBuilt - comp.yearBuilt;
    adj.yearBuilt = Math.round(yearDiff * ADJUSTMENT_RULES.yearBuiltRate * comp.salePrice);

    // 4. Baths (Full)
    const fullBathsDiff = target.bathsFull - comp.bathsFull;
    adj.bathsFull = fullBathsDiff * ADJUSTMENT_RULES.fullBathValue;

    // 5. Baths (Half)
    const halfBathsDiff = target.bathsHalf - comp.bathsHalf;
    adj.bathsHalf = halfBathsDiff * ADJUSTMENT_RULES.halfBathValue;

    // 6. Gross Living Area (GLA)
    const glaDiff = target.gla - comp.gla;
    adj.gla = glaDiff * ADJUSTMENT_RULES.glaRate;

    // 7. Kitchen Quality
    const kitchenDiff = target.kitchen - comp.kitchen;
    adj.kitchen = kitchenDiff * ADJUSTMENT_RULES.kitchenRate;

    // 8. Fireplaces
    const fireplacesDiff = target.fireplaces - comp.fireplaces;
    adj.fireplaces = fireplacesDiff * ADJUSTMENT_RULES.fireplaceValue;

    // 9. Patio Brick
    const patioBrickDiff = target.patioBrick - comp.patioBrick;
    adj.patioBrick = patioBrickDiff * ADJUSTMENT_RULES.brickPatioValue;

    // 10. Wood Deck
    const woodDeckDiff = target.woodDeck - comp.woodDeck;
    adj.woodDeck = woodDeckDiff * ADJUSTMENT_RULES.woodDeckValue;

    // 11. Energy Savings
    const energyDiff = target.energySavings - comp.energySavings;
    adj.energySavings = energyDiff * ADJUSTMENT_RULES.energySavingRate;

    // Calculate sum of all adjustments
    const sum = Object.values(adj).reduce((a, b) => a + b, 0);
    adj.netAdjustment = sum;
    adj.adjustedSalePrice = comp.salePrice + sum;

    return adj;
}
