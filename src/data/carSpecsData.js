// Comprehensive technical specs database for Koenigsegg Hypercars
export const KOENIGSEGG_SPECS_DATABASE = {
    'jesko absolut': {
        hp: '1,600 BHP',
        torque: '1,500 Nm @ 5,100 rpm',
        acceleration: '0-100 km/h in 2.5s',
        topSpeed: '530+ km/h (Theoretical)',
        weight: '1,390 kg',
        downforce: '150 kg (Low Drag Setup)',
        engineType: '5.0L Twin-Turbo Flat-Plane V8',
        transmission: '9-speed Koenigsegg LST (Light Speed Transmission)',
        monocoque: 'Carbon Fiber with Aluminium Honeycomb (65,000 Nm/deg)',
        curbWeight: '1,390 kg (Dry weight 1,290 kg)',
        brakes: 'Front 410mm Carbon Ceramic / Rear 395mm Carbon Ceramic',
        aerodynamics: 'Cd 0.278 ultra-low drag coefficient with twin rear fins',
        bespokeFeatures: ['Ghost Package Carbon Trim', 'Triplex Rear Suspension', 'Synchro-Helix Doors', 'SmartCluster Gyro Screen'],
        soundProfile: { idleFreq: 85, revFreq: 420 }
    },
    'jesko attack': {
        hp: '1,600 BHP',
        torque: '1,500 Nm @ 5,100 rpm',
        acceleration: '0-100 km/h in 2.5s',
        topSpeed: '480 km/h',
        weight: '1,420 kg',
        downforce: '1,400 kg @ 275 km/h',
        engineType: '5.0L Twin-Turbo V8 with E85 FlexFuel',
        transmission: '9-speed LST Multi-Clutch',
        monocoque: 'Carbon Monocoque with integrated fuel tank',
        curbWeight: '1,420 kg',
        brakes: 'Ventilated Carbon Ceramic Discs with 6-piston front calipers',
        aerodynamics: 'Active rear wing & active front underbody diffusers',
        bespokeFeatures: ['Active High-Downforce Rear Wing', 'Triplex Front & Rear Suspension', 'Hollow Carbon Fiber Wheels'],
        soundProfile: { idleFreq: 90, revFreq: 460 }
    },
    'gemera': {
        hp: '2,300 BHP (HV8 Package)',
        torque: '2,750 Nm combined',
        acceleration: '0-100 km/h in 1.9s',
        topSpeed: '400 km/h',
        weight: '1,850 kg',
        downforce: '450 kg',
        engineType: 'Dark Matter E-Motor + 5.0L Twin-Turbo V8',
        transmission: 'LSTT (Light Speed Tourbillon Transmission)',
        monocoque: 'Full Carbon Fiber 4-seater Monocoque',
        curbWeight: '1,850 kg',
        brakes: 'Carbon Ceramic Discs all round',
        aerodynamics: 'Full underbody venturi channels & active rear flap',
        bespokeFeatures: ['4 Full-sized Heated Seats', '8 Heated & Cooled Cup Holders', 'Koenigsegg DVT Cameras', 'Memory Foam Seats'],
        soundProfile: { idleFreq: 75, revFreq: 400 }
    },
    'regera': {
        hp: '1,500+ BHP',
        torque: '2,000+ Nm',
        acceleration: '0-100 km/h in 2.8s (0-400 km/h in 28.8s)',
        topSpeed: '404 km/h',
        weight: '1,590 kg',
        downforce: '450 kg @ 250 km/h',
        engineType: '5.0L V8 Twin-Turbo + 3 Electric Motors',
        transmission: 'KDD (Koenigsegg Direct Drive - Direct Drive system)',
        monocoque: 'Pre-impregnated Carbon Fiber/Kevlar Monocoque',
        curbWeight: '1,590 kg',
        brakes: 'Front 397mm / Rear 380mm Carbon Ceramic Discs',
        aerodynamics: 'Fully robotized body panels (Autoskin) & active rear spoiler',
        bespokeFeatures: ['Autoskin Robotized Panels', '800V Battery System', 'Fish-tail Akrapovič Exhaust Tip'],
        soundProfile: { idleFreq: 80, revFreq: 380 }
    },
    'cc850': {
        hp: '1,385 BHP (on E85)',
        torque: '1,385 Nm @ 4,800 rpm',
        acceleration: '0-100 km/h in 2.7s',
        topSpeed: '450+ km/h',
        weight: '1,385 kg (1:1 Power-to-Weight Ratio)',
        downforce: '207 kg @ 250 km/h',
        engineType: '5.0L Twin-Turbo V8 (No Flywheel)',
        transmission: 'ESS (Engage Shift System - 9-speed LST + 6-speed Manual Gated Shifter)',
        monocoque: 'Carbon monocoque with honeycomb sandwich structure',
        curbWeight: '1,385 kg',
        brakes: 'Carbon Ceramic Matrix Discs',
        aerodynamics: 'Classic low-drag CC8S silhouette with active rear wing',
        bespokeFeatures: ['Gated Manual ESS Shifter with Open Linkage', 'Analog Swiss Chronometer Gauge Cluster', 'Telephone Dial Carbon Wheels'],
        soundProfile: { idleFreq: 95, revFreq: 480 }
    }
};

export const DEFAULT_HYPERCAR_SPECS = {
    hp: '1,500+ BHP',
    torque: '1,500 Nm',
    acceleration: '0-100 km/h in 2.6s',
    topSpeed: '450+ km/h',
    weight: '1,400 kg',
    downforce: '600 kg @ 250 km/h',
    engineType: '5.0L Quad-Cam Twin-Turbo V8',
    transmission: '9-speed Koenigsegg Light Speed Transmission',
    monocoque: 'Ultra-light Carbon Fiber Monocoque (65,000 Nm/deg)',
    curbWeight: '1,400 kg',
    brakes: 'Koenigsegg Carbon Ceramic Discs with Ceramic Pistons',
    aerodynamics: 'Active aero package with dynamic underbody airflow control',
    bespokeFeatures: ['Ghost Package Carbon Trim', 'Triplex Suspension', 'Dihedral Synchro-Helix Doors', 'Custom Alcantara Interior'],
    soundProfile: { idleFreq: 85, revFreq: 440 }
};

export function getCarSpecs(carModel) {
    if (!carModel) return DEFAULT_HYPERCAR_SPECS;
    const normalized = carModel.toLowerCase().trim();
    
    for (const [key, specs] of Object.entries(KOENIGSEGG_SPECS_DATABASE)) {
        if (normalized.includes(key)) {
            return specs;
        }
    }
    return DEFAULT_HYPERCAR_SPECS;
}
