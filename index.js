(function () {
    const api = window.SubwayBuilderAPI;

    // ==========================================
    // Speed Changes
    // ==========================================  
    api.modifyColors({
    TRACK_SPEED_COLORS: [
        { speedKmh: 10,  hex: '#7C3AED' }, // ~6 mph    violet
        { speedKmh: 25,  hex: '#4F6BED' }, // ~16 mph   blue
        { speedKmh: 50,  hex: '#0891B2' }, // ~31 mph   teal
        { speedKmh: 75,  hex: '#10B981' }, // ~47 mph   green
        { speedKmh: 90,  hex: '#65A30D' }, // ~56 mph   lime
        { speedKmh: 130, hex: '#CA8A04' }, // ~80 mph   gold
        { speedKmh: 177, hex: '#EA580C' }, // ~110 mph  orange
        { speedKmh: 258, hex: '#DC2626' }, // ~160 mph  red
        ],
    });

    // ==========================================
    // Track Types
    // ==========================================  

    // Electric Commuter Rail
    window.SubwayBuilderAPI.trains.modifyTrainType('commuter-rail', { description: 'Standard-speed electrified Class 4 rail with maximum speeds of 80 mph.', stats: { carsPerCarSet: 1, minCars: 2, minStationLength: 58 } });

    // Diesel Commuter Rail
    window.SubwayBuilderAPI.trains.modifyTrainType('commuter-rail-diesel', { description: 'Standard-speed Class 4 rail with maximum speeds of 80 mph.', stats: { minCars: 2, minStationLength: 58 } });

    const vanillaElectricRail = api.trains.getTrainType('commuter-rail');
    const vanillaDieselRail = api.trains.getTrainType('commuter-rail-diesel');

    // Electric Regional Rail
    const electricRegionalRail = JSON.parse(JSON.stringify(vanillaElectricRail));

    electricRegionalRail.id = 'electric-regional-rail';
    electricRegionalRail.name = 'Electric Regional Rail';
    electricRegionalRail.description = 'Higher-speed electrified Class 6 rail with maximum speeds of 110 mph. Costs 2x as much as commuter rail to build and mantain.';

    electricRegionalRail.stats.maxSpeed = 49.1744;

    electricRegionalRail.appearance = { ...(electricRegionalRail.appearance || {}), color: '#DA70D6' };

    electricRegionalRail.invisible = 'train';

    // Track costs (assume stations are effectively same price)
    electricRegionalRail.stats.baseTrackCost *= 2;
    electricRegionalRail.stats.trackMaintenanceCostPerMeter *= 2;
    electricRegionalRail.gradeCrossingBaseCost *= 2; // need quad gates

    api.trains.registerTrainType(electricRegionalRail);
    // Diesel Regional Rail
    const dieselRegionalRail = JSON.parse(JSON.stringify(vanillaDieselRail));

    dieselRegionalRail.id = 'diesel-regional-rail';
    dieselRegionalRail.name = 'Diesel Regional Rail';
    dieselRegionalRail.description = 'Higher-speed Class 6 rail with maximum speeds of 110 mph. Costs 2x as much as commuter rail to build and mantain.';

    dieselRegionalRail.stats.maxSpeed = 49.1744;



    dieselRegionalRail.appearance = { ...(dieselRegionalRail.appearance || {}), color: '#D5B60A' };

    dieselRegionalRail.invisible = 'train';

    // Track costs (assume stations are effectively same price)
    dieselRegionalRail.stats.baseTrackCost *= 2;
    dieselRegionalRail.stats.trackMaintenanceCostPerMeter *= 2;
    dieselRegionalRail.gradeCrossingBaseCost *= 2; // need quad gates

    dieselRegionalRail.trackConversions = [{ to: 'electric-regional-rail', costPerMeter: 16000, stationCost: 5000000 }];

    api.trains.registerTrainType(dieselRegionalRail);

    // ==========================================
    // Combined Track + Train Types
    // ========================================== 

    // High-Speed Rail
    const highSpeedRail = JSON.parse(JSON.stringify(vanillaElectricRail));

    highSpeedRail.id = 'high-speed-rail';
    highSpeedRail.name = 'High-Speed Rail';
    highSpeedRail.description = "High-Speed Class 8 rail and associated generic train based off of the Amtrak's Acela Avelia Liberty with maximum speeds of 160 mph. Costs 4x as much as commuter rail to build and mantain, and does not allow grade crossings."; 

    highSpeedRail.stats.maxSpeed = 71.5264;
    highSpeedRail.stats.maxAcceleration = 0.44;
    highSpeedRail.stats.maxDeceleration = 1.1;
    highSpeedRail.stats.minCars = 9;
    highSpeedRail.stats.maxCars = 14;
    highSpeedRail.stats.carsPerCarSet = 1;
    highSpeedRail.stats.capacityPerCar = 43;
    highSpeedRail.stats.trainWidth = 3.05;
    highSpeedRail.stats.minStationLength = 240;
    highSpeedRail.stats.seatsPerCar = 49;
    highSpeedRail.stats.doorsPerCarPerSide = 1;
    highSpeedRail.stats.carCost = 9_000_000;
    highSpeedRail.stats.stopTimeSeconds = 120;
    highSpeedRail.stats.turnaroundTimeSeconds = 600; 

    // Operational costs
    highSpeedRail.stats.trainOperationalCostPerHour *= 1.5;
    highSpeedRail.stats.carOperationalCostPerHour *= 1.5;

    // Track costs (assume stations are effectively same price)
    highSpeedRail.stats.baseTrackCost *= 4;
    highSpeedRail.stats.trackMaintenanceCostPerMeter *= 4;

    highSpeedRail.allowGradeCrossing = false;
    highSpeedRail.appearance = { ...(highSpeedRail.appearance || {}), color: '#C8102E' };

    highSpeedRail.invisible = false;
    highSpeedRail.compatibleTrackTypes = ['commuter-rail','electric-regional-rail','high-speed-rail'];

    // ==========================================
    // Train Types
    // ========================================== 

    // Electric Commuter Train
    const electricSingleLevelRail = JSON.parse(JSON.stringify(vanillaElectricRail));

    electricSingleLevelRail.id = 'electric-single-level-rail';
    electricSingleLevelRail.name = 'Electric Single-Level Rail';
    electricSingleLevelRail.description = 'Standard electric train modeled after NJ Transit\'s Bombardier ALP-46 pulling Comet V Coaches - maximum speed of 110 mph';

    electricSingleLevelRail.stats.minCars = 2;
    electricSingleLevelRail.stats.maxSpeed = 49.1744;
    electricSingleLevelRail.stats.seatsPerCar = 112;
    electricSingleLevelRail.stats.capacityPerCar = 112;
    electricSingleLevelRail.stats.doorsPerCarPerSide = 4;
    electricSingleLevelRail.invisible = 'track';
    
    electricSingleLevelRail.compatibleTrackTypes = ['commuter-rail','electric-regional-rail','high-speed-rail'];

    api.trains.registerTrainType(electricSingleLevelRail);
    // Diesel Commuter Train
    const dieselSingleLevelRail = JSON.parse(JSON.stringify(vanillaDieselRail));

    dieselSingleLevelRail.id = 'diesel-single-level-rail';
    dieselSingleLevelRail.name = 'Diesel Single-Level Rail';
    dieselSingleLevelRail.description = 'Standard diesel train modeled after NJ Transit\'s Bombardier ALP-45 pulling Comet V Coaches - maximum speed of 110 mph';

    dieselSingleLevelRail.stats.minCars = 2;
    dieselSingleLevelRail.stats.maxSpeed = 49.1744;
    dieselSingleLevelRail.invisible = 'track';

    dieselSingleLevelRail.compatibleTrackTypes = ['commuter-rail','commuter-rail-diesel','electric-regional-rail','diesel-regional-rail','high-speed-rail'];

    api.trains.registerTrainType(dieselSingleLevelRail);
    // Electric Multilevel Train
    const electricMultilevelRail = JSON.parse(JSON.stringify(vanillaElectricRail));

    electricMultilevelRail.id = 'electric-multilevel-rail';
    electricMultilevelRail.name = 'Electric MultiLevel Rail';
    electricMultilevelRail.description = 'Higher-capacity electric multilevel train modeled after NJ Transit\'s Bombardier ALP-46 pulling MultiLevel II Coaches';

    electricMultilevelRail.stats.maxSpeed = 49.1744;
    electricMultilevelRail.stats.maxAcceleration = 0.76;
    electricMultilevelRail.stats.minCars = 2;
    electricMultilevelRail.stats.maxCars = 14;
    electricMultilevelRail.stats.carsPerCarSet = 1;
    electricMultilevelRail.stats.capacityPerCar = 142;
    electricMultilevelRail.stats.trainWidth = 3.05;
    electricMultilevelRail.stats.seatsPerCar = 142;
    electricMultilevelRail.stats.doorsPerCarPerSide = 4;
    electricMultilevelRail.stats.carCost = 4_500_000;

    // Operational costs (train cost is the same, as it's same locomotive)
    electricMultilevelRail.stats.carOperationalCostPerHour *= 1.15;

    electricMultilevelRail.invisible = 'track';
    
    electricMultilevelRail.compatibleTrackTypes = ['commuter-rail','electric-regional-rail','high-speed-rail'];

    api.trains.registerTrainType(electricMultilevelRail);

    // Diesel Multilevel Train
    const dieselMultilevelRail = JSON.parse(JSON.stringify(vanillaDieselRail));

    dieselMultilevelRail.id = 'diesel-multilevel-rail';
    dieselMultilevelRail.name = 'Diesel MultiLevel Rail';
    dieselMultilevelRail.description = 'Higher-capacity diesel multilevel train for longer routes where there\'s not money for electrification. Modeled after NJ Transit\'s Bombardier ALP-45DP pulling MultiLevel II Coaches';
        
    dieselMultilevelRail.stats.maxSpeed = 49.1744;
    dieselMultilevelRail.stats.maxAcceleration = 0.34;
    dieselMultilevelRail.stats.minCars = 2;
    dieselMultilevelRail.stats.maxCars = 14;
    dieselMultilevelRail.stats.carsPerCarSet = 1;
    dieselMultilevelRail.stats.capacityPerCar = 142;
    dieselMultilevelRail.stats.trainWidth = 3.05;
    dieselMultilevelRail.stats.seatsPerCar = 142;
    dieselMultilevelRail.stats.doorsPerCarPerSide = 4;
    dieselMultilevelRail.stats.carCost = 4_000_000;

    // Operational costs (train cost is the same, as it's same locomotive)
    dieselMultilevelRail.stats.carOperationalCostPerHour *= 1.15;

    dieselMultilevelRail.invisible = 'track';
    
    dieselMultilevelRail.compatibleTrackTypes = ['commuter-rail','commuter-rail-diesel','electric-regional-rail','diesel-regional-rail','high-speed-rail'];

    api.trains.registerTrainType(dieselMultilevelRail);

    // Moving this later so it's at the bottom of the list
    api.trains.registerTrainType(highSpeedRail);

    window.SubwayBuilderAPI.trains.modifyTrainType('commuter-rail', { invisible: 'train' });
    window.SubwayBuilderAPI.trains.modifyTrainType('commuter-rail-diesel', { invisible: 'train' });

})();