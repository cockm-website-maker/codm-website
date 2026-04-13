export type WeaponCategory = 'Assault Rifle' | 'SMG' | 'Sniper' | 'LMG' | 'Shotgun' | 'Marksman' | 'Pistol';

export type AttachmentType = 'Barrel' | 'Optic' | 'Stock' | 'Perk' | 'Laser' | 'Underbarrel' | 'Rear Grip' | 'Ammunition' | 'Muzzle';

export interface Attachment {
  id: string;
  name: string;
  type: AttachmentType;
  description?: string;
  pros?: string[];
  cons?: string[];
  rangeOverrides?: { index: number; baseDamage: number }[];
  multiplierOverrides?: Partial<Multipliers>;
  fireIntervalOverride?: number;
  burstStatsOverride?: {
    shotsPerBurst?: number;
    fireIntervalInBurst?: number;
    delayBetweenBursts?: number;
  } | null;
  exclusiveTo?: string[];
  disabledSlots?: AttachmentType[];
}

export interface Multipliers {
  head: number;
  chest: number;
  stomach: number;
  upperArm: number;
  lowerArm: number;
  legs: number;
}

export interface RangeLevel {
  distance: number; // distance in meters
  baseDamage: number;
}

export interface SpreadStats {
  max: number;
  initial: number;
}

export interface BulletImpact {
  base: number;
  bonus: number;
}

export interface Weapon {
  id: string;
  name: string;
  category: WeaponCategory;
  image: string;
  description?: string;
  availableAttachments: AttachmentType[];
  scale?: number;
  multipliers: Multipliers;
  ranges: RangeLevel[];
  adsSpread: SpreadStats;
  hipfireSpread: SpreadStats;
  fireInterval: number;
  adsTime: number;
  movementSpeed: number;
  sprintSpeed: number;
  adsMovementSpeed: number;
  sprintToFire: number;
  magCapacity: number;
  reloadTime: number;
  emptyReloadTime: number;
  hitFlinch: number;
  bulletImpact: BulletImpact;
  verticalRecoil: number;
  horizontalRecoil: number;
  burstStats?: {
    shotsPerBurst: number;
    fireIntervalInBurst: number;
    delayBetweenBursts: number;
  };
}

export const ATTACHMENTS: Attachment[] = [
  // Barrels
  { 
    id: '2A', 
    name: 'MIP Light', 
    type: 'Barrel', 
    pros: ['-8.0% ADS Time'],
    cons: ['+9.0% ADS Bullet Spread', '+1.6% Horizontal Recoil', '+1.6% Vertical Recoil'],
    exclusiveTo: ['type25']
  },
  { 
    id: '2B', 
    name: 'MIP Light Barrel (Short)', 
    type: 'Barrel', 
    pros: ['-10.0% ADS Time', '+3.0% Movement Speed', '+2.0% ADS Movement Speed'],
    cons: ['+6.0% ADS Bullet Spread', '+7.0% Vertical Recoil'],
    exclusiveTo: ['type25']
  },
  { 
    id: '2C', 
    name: 'MIP Extended Light Barrel', 
    type: 'Barrel', 
    pros: ['+20.0% Damage Range', '-7.6% ADS Bullet Spread', '-8.0% Horizontal Recoil'],
    cons: ['+12.0% ADS Time'],
    exclusiveTo: ['type25']
  },
  {
    id: '2A',
    name: 'MIP Light Barrel (Short)',
    type: 'Barrel',
    pros: ['-12.0% ADS Time', '+3.0% Movement Speed', '+2.0% ADS Movement Speed'],
    cons: ['+3.0% ADS Bullet Spread', '+9.6% Vertical Recoil'],
    exclusiveTo: ['m16']
  },
  {
    id: '2B',
    name: 'OWC Marksman',
    type: 'Barrel',
    pros: ['-4.4% ADS Bullet Spread', '+35.0% Damage Range', '-8.2% Horizontal Recoil', '-8.2% Vertical Recoil'],
    cons: ['-4.0% Movement Speed', '-12.0% ADS Movement Speed', '+16.0% ADS Time'],
    exclusiveTo: ['m16']
  },
  {
    id: '2C',
    name: 'YKM Integral Suppressor Light',
    type: 'Barrel',
    pros: ['Silenced', '-8.0% ADS Time'],
    cons: ['+4.8% ADS Bullet Spread', '+1.6% Horizontal Recoil', '+7.4% Vertical Recoil'],
    exclusiveTo: ['m16'],
    disabledSlots: ['Muzzle']
  },
  // Optics
  { id: '3A', name: 'Red Dot Sight / Holographic', type: 'Optic', pros: ['Zoom'], cons: [] },
  { id: '3L', name: 'Tactical Scope', type: 'Optic', pros: ['Zoom'], cons: ['+7.0% ADS Time'] },
  { id: '3M', name: '3x Tactical Scope', type: 'Optic', pros: ['Zoom'], cons: ['+8.0% ADS Time'] },
  { id: '3P', name: '4x Tactical Scope', type: 'Optic', pros: ['Zoom'], cons: ['+10.0% ADS Time'] },
  { id: '3Q', name: '4.4x Tactical Scope', type: 'Optic', pros: ['Zoom'], cons: ['+10.0% ADS Time'] },
  
  // Stocks
  { 
    id: '4A', 
    name: 'YKM Light Stock', 
    type: 'Stock', 
    pros: ['+20.0% ADS Movement Speed'],
    cons: ['+6.8% ADS Bullet Spread', '+1.6% Horizontal Recoil', '+1.6% Vertical Recoil'],
    exclusiveTo: ['type25']
  },
  { 
    id: '4B', 
    name: 'YKM Combat Stock', 
    type: 'Stock', 
    pros: ['-15.0% ADS Time'],
    cons: ['+12.0% ADS Bullet Spread', '+10.0% Hit Flinch', '+3.2% Horizontal Recoil', '+3.2% Vertical Recoil'],
    exclusiveTo: ['type25']
  },
  { 
    id: '4C', 
    name: 'RTC Steady Stock', 
    type: 'Stock', 
    pros: ['-11.2% ADS Bullet Spread', '-30.0% Hit Flinch', '-10.0% Horizontal Recoil'],
    cons: ['-10.0% ADS Movement Speed'],
    exclusiveTo: ['type25']
  },
  {
    id: '4A',
    name: 'No Stock',
    type: 'Stock',
    pros: ['-14.0% ADS Time', '+3.0% Movement Speed', '+10.0% ADS Movement Speed'],
    cons: ['+9.6% ADS Bullet Spread', '+8.0% Hit Flinch', '+10.8% Vertical Recoil'],
    exclusiveTo: ['m16']
  },
  {
    id: '4B',
    name: 'YKM Light Stock',
    type: 'Stock',
    pros: ['+16.0% ADS Movement Speed'],
    cons: ['+8.4% ADS Bullet Spread', '+1.8% Horizontal Recoil', '+1.8% Vertical Recoil'],
    exclusiveTo: ['m16']
  },
  {
    id: '4C',
    name: 'YKM Combat Stock',
    type: 'Stock',
    pros: ['+6.0% ADS Movement Speed', '-8.0% ADS Time'],
    cons: ['+10.0% ADS Bullet Spread', '+8.0% Hit Flinch', '+3.9% Horizontal Recoil', '+3.9% Vertical Recoil'],
    exclusiveTo: ['m16']
  },
  {
    id: '4D',
    name: 'MIP Strike Stock',
    type: 'Stock',
    pros: ['-6.6% ADS Bullet Spread', '-15.0% Hit Flinch', '-6.7% Horizontal Recoil'],
    cons: ['-12.0% ADS Movement Speed'],
    exclusiveTo: ['m16']
  },
  // Lasers
  { 
    id: '6A', 
    name: 'RTC Laser 1mW', 
    type: 'Laser', 
    pros: ['-18.0% Hipfire Bullet Spread'], 
    cons: [] 
  },
  { 
    id: '6B', 
    name: 'MIP Laser 5mW', 
    type: 'Laser', 
    pros: ['-17.0% Hipfire Bullet Spread', '-25.0% Sprint-to-Fire Delay'], 
    cons: ['Visible Laser Sights'] 
  },
  { 
    id: '6C', 
    name: 'OWC Laser - Tactical', 
    type: 'Laser', 
    pros: ['-8.0% ADS Time', '-9.2% ADS Bullet Spread'], 
    cons: ['Visible Laser Sights'] 
  },

  // Underbarrels
  { 
    id: '7A', 
    name: 'Strike Foregrip', 
    type: 'Underbarrel', 
    pros: ['-7.6% Vertical Recoil', '-4.4% ADS Bullet Spread'],
    cons: ['-1.0% Movement Speed', '-15.0% ADS Movement Speed']
  },
  { 
    id: '7B', 
    name: 'Merc Foregrip', 
    type: 'Underbarrel', 
    pros: ['-6.9% Vertical Recoil', '-11.2% Hipfire Bullet Spread'],
    cons: ['-10.0% ADS Movement Speed', '+10.0% ADS Time']
  },
  { 
    id: '7C', 
    name: 'Operator Foregrip', 
    type: 'Underbarrel', 
    pros: ['-13.9% Vertical Recoil'],
    cons: ['+8.0% ADS Time']
  },
  { 
    id: '7D', 
    name: 'Ranger Foregrip', 
    type: 'Underbarrel', 
    pros: ['-12.9% Vertical Recoil', '-12.2% ADS Bullet Spread', '-3.7% Horizontal Recoil'],
    cons: ['-10.0% ADS Movement Speed', '+15.0% ADS Time']
  },
  { 
    id: '7E', 
    name: 'Tactical Foregrip A', 
    type: 'Underbarrel', 
    pros: ['-10.0% ADS Bullet Spread', '-6.4% Horizontal Recoil'],
    cons: ['-1.0% Movement Speed', '-5.0% ADS Movement Speed'],
    exclusiveTo: ['type25']
  },
  { 
    id: '7E', 
    name: 'Tactical Foregrip A', 
    type: 'Underbarrel', 
    pros: ['-10.0% ADS Bullet Spread'],
    cons: ['-1.0% Movement Speed', '-5.0% ADS Movement Speed'],
    exclusiveTo: ['m16']
  },
  { 
    id: '7E', 
    name: 'Tactical Foregrip A', 
    type: 'Underbarrel', 
    pros: ['-10.0% ADS Bullet Spread'],
    cons: ['-1.0% Movement Speed', '-5.0% ADS Movement Speed'],
    exclusiveTo: ['ak117']
  },
  { 
    id: '7F', 
    name: 'Tactical Foregrip B', 
    type: 'Underbarrel', 
    pros: ['-5.2% ADS Bullet Spread', '-13.2% Horizontal Recoil'],
    cons: ['+8.0% ADS Time', '-6.0% ADS Movement Speed'],
    exclusiveTo: ['ak117']
  },

  // Rear Grips
  { 
    id: '8A', 
    name: 'Granulated Grip Tape', 
    type: 'Rear Grip', 
    pros: ['-11.6% ADS Bullet Spread'],
    cons: ['-4.0% ADS Movement Speed'],
    exclusiveTo: ['type25']
  },
  { 
    id: '8B', 
    name: 'Rubberized Grip Tape', 
    type: 'Rear Grip', 
    pros: ['-13.2% Vertical Recoil'],
    cons: ['+9.2% ADS Bullet Spread'],
    exclusiveTo: ['type25']
  },
  { 
    id: '8C', 
    name: 'Stippled Grip Tape', 
    type: 'Rear Grip', 
    pros: ['-5.0% ADS Time', '-15.0% Sprint-to-Fire Delay'],
    cons: ['+12.0% ADS Bullet Spread', '+3.2% Vertical Recoil', '+3.2% Horizontal Recoil'],
    exclusiveTo: ['type25']
  },
  { 
    id: '9A', 
    name: 'Granulated Grip Tape', 
    type: 'Rear Grip', 
    pros: ['-11.6% ADS Bullet Spread'],
    cons: ['-4.0% ADS Movement Speed'],
    exclusiveTo: ['m16', 'ak117']
  },
  { 
    id: '9B', 
    name: 'Rubberized Grip Tape', 
    type: 'Rear Grip', 
    pros: ['-13.2% Vertical Recoil'],
    cons: ['+9.2% ADS Bullet Spread'],
    exclusiveTo: ['m16', 'ak117']
  },
  { 
    id: '9C', 
    name: 'Stippled Grip Tape', 
    type: 'Rear Grip', 
    pros: ['-5.0% ADS Time', '-15.0% Sprint-to-Fire Delay'],
    cons: ['+12.0% ADS Bullet Spread', '+3.2% Vertical Recoil', '+3.2% Horizontal Recoil'],
    exclusiveTo: ['m16', 'ak117']
  },

  // Muzzles
  { 
    id: '1A', 
    name: 'Tactical Suppressor', 
    type: 'Muzzle', 
    pros: ['Silenced'],
    cons: ['+5.0% ADS Time']
  },
  { 
    id: '1B', 
    name: 'OWC Light Suppressor', 
    type: 'Muzzle', 
    pros: ['Silenced'],
    cons: ['-20.0% Damage Range']
  },
  { 
    id: '1C', 
    name: 'Monolithic Suppressor', 
    type: 'Muzzle', 
    pros: ['Silenced', '+25.0% Damage Range'],
    cons: ['+7.0% ADS Bullet Spread', '+12.0% ADS Time']
  },
  { 
    id: '1D', 
    name: 'OWC Light Compensator', 
    type: 'Muzzle', 
    pros: ['-11.1% Vertical Recoil', '-7.0% Horizontal Recoil'],
    cons: ['+5.0% ADS Time', '+8.0% ADS Bullet Spread']
  },
  { 
    id: '1E', 
    name: 'MIP Light Flash Guard', 
    type: 'Muzzle', 
    pros: ['-12.0% ADS Bullet Spread', '-12.0% Hipfire Bullet Spread', 'Hidden Muzzle Flash'],
    cons: ['+5.0% ADS Time']
  },
  { 
    id: '1F', 
    name: 'RTC Light Muzzle Brake', 
    type: 'Muzzle', 
    pros: ['-10.0% Vertical Recoil', '-10.0% Horizontal Recoil'],
    cons: ['+5.0% ADS Time', '+5.0% ADS Bullet Spread']
  },
  { 
    id: '1G', 
    name: 'MIP Light Muzzle Brake', 
    type: 'Muzzle', 
    pros: ['-18.1% Horizontal Recoil', '-6.4% ADS Bullet Spread'],
    cons: ['+10.0% ADS Time', '+6.4% Vertical Recoil'],
    exclusiveTo: ['ak117']
  },
  // Perks
  { 
    id: '5A', 
    name: 'FMJ', 
    type: 'Perk', 
    pros: ['+ Material Penetration'], 
    cons: [] 
  },
  { 
    id: '5B', 
    name: 'Sleight of Hand', 
    type: 'Perk', 
    pros: ['-15.0% Reload Time'], 
    cons: [] 
  },
  { 
    id: '5C', 
    name: 'Wounding', 
    type: 'Perk', 
    pros: ['Wound Infliction Effect'], 
    cons: [] 
  },
  { 
    id: '5D', 
    name: 'Full Ammo', 
    type: 'Perk', 
    pros: ['Max Starting Ammo'], 
    cons: [] 
  },
  { 
    id: '5E', 
    name: 'Disable', 
    type: 'Perk', 
    pros: ['Leg shots impair enemy motion', 'Body shots impair enemy motion (LMG, SR & MR)'], 
    cons: [] 
  },
  { 
    id: '5F', 
    name: 'Tough', 
    type: 'Perk', 
    pros: ['Speed up after respawn'], 
    cons: [] 
  },
  { 
    id: '5G', 
    name: 'Long Shot', 
    type: 'Perk', 
    pros: ['+10.0% Damage Range'], 
    cons: [] 
  },
  { 
    id: '5H', 
    name: 'Melee Master', 
    type: 'Perk', 
    pros: ['Close range kill bullet recovery'], 
    cons: [] 
  },
  { 
    id: '5I', 
    name: 'Wild Fire', 
    type: 'Perk', 
    pros: ['Switches to Fully Automatic Fire'], 
    cons: ['Fire Interval', 'Body Part Damage Multiplier', '+5.0% Hit Flinch'],
    exclusiveTo: ['m16'],
    fireIntervalOverride: 97.1,
    burstStatsOverride: null,
    multiplierOverrides: {
      head: 1.4,
      chest: 1.2,
      stomach: 1.1,
      upperArm: 1.0,
      lowerArm: 1.0,
      legs: 1.0
    }
  },
  // Ammunition
  { 
    id: '9A', 
    name: '38 Round Extended Mag', 
    type: 'Ammunition', 
    pros: ['+8 Magazine Capacity'], 
    cons: ['-1.0% Movement Speed', '+5.0% Reload Time'],
    exclusiveTo: ['type25']
  },
  { 
    id: '9B', 
    name: '46 Round Extended Mag', 
    type: 'Ammunition', 
    pros: ['+16 Magazine Capacity'], 
    cons: ['-3.0% Movement Speed', '-3.0% ADS Movement Speed', '+9.0% Reload Time', '+6.0% ADS Time'],
    exclusiveTo: ['type25']
  },
  { 
    id: '9C', 
    name: 'Fast Reload', 
    type: 'Ammunition', 
    pros: ['-25.0% Reload Time'], 
    cons: [],
    exclusiveTo: ['type25']
  },
  { 
    id: '9D', 
    name: '42 Round Fast Reload', 
    type: 'Ammunition', 
    pros: ['+12 Magazine Capacity', '-10.0% Reload Time'], 
    cons: ['-3.0% Movement Speed', '-3.0% ADS Movement Speed', '+6.0% ADS Time'],
    exclusiveTo: ['type25']
  },
  { 
    id: '9E', 
    name: 'Stopping Power Reload', 
    type: 'Ammunition', 
    pros: ['+4 Magazine Capacity', 'Bodypart Damage Multiplier', '+10.0% Bullet Impact'], 
    cons: ['+10.0% Vertical Recoil', '+8.0% ADS Bullet Spread', '+10.0% Horizontal Recoil'],
    rangeOverrides: [
      { index: 0, baseDamage: 28 },
      { index: 1, baseDamage: 24 }
    ],
    multiplierOverrides: {
      head: 1.3
    },
    exclusiveTo: ['type25']
  },
  { 
    id: '8A', 
    name: '39 Round Extended Mag', 
    type: 'Ammunition', 
    pros: ['+9 Magazine Capacity'], 
    cons: ['-2.0% Movement Speed', '+5.0% Reload Time'],
    exclusiveTo: ['m16']
  },
  { 
    id: '8B', 
    name: '48 Round Extended Mag', 
    type: 'Ammunition', 
    pros: ['+18 Magazine Capacity'], 
    cons: ['-3.0% Movement Speed', '+9.0% Reload Time', '+3.5% ADS Time'],
    exclusiveTo: ['m16']
  },
];

export const WEAPONS: Weapon[] = [
  {
    id: 'type25',
    name: 'Type 25',
    category: 'Assault Rifle',
    image: '/images/assault rifle/type 25.png',
    description: 'High fire rate assault rifle with moderate recoil, excellent for close to mid-range.',
    availableAttachments: ['Muzzle', 'Barrel', 'Optic', 'Stock', 'Perk', 'Laser', 'Underbarrel', 'Rear Grip', 'Ammunition'],
    scale: 1.4,
    multipliers: {
      head: 1.2,
      chest: 1.1,
      stomach: 1.1,
      upperArm: 1.1,
      lowerArm: 1.1,
      legs: 1.0
    },
    ranges: [
      { distance: 10, baseDamage: 24 },
      { distance: 17, baseDamage: 22 },
      { distance: 25, baseDamage: 19 },
      { distance: 999, baseDamage: 16 }
    ],
    adsSpread: { max: 16, initial: 8 },
    hipfireSpread: { max: 230, initial: 100 },
    fireInterval: 70,
    adsTime: 257,
    movementSpeed: 4.88,
    sprintSpeed: 6.34,
    adsMovementSpeed: 3.17,
    sprintToFire: 140,
    magCapacity: 30,
    reloadTime: 1.36,
    emptyReloadTime: 1.50,
    hitFlinch: 0.6,
    bulletImpact: { base: 1.00, bonus: 0.60 },
    verticalRecoil: 30,
    horizontalRecoil: 20
  },
  {
    id: 'm16',
    name: 'M16',
    category: 'Assault Rifle',
    image: '/images/assault rifle/m16.png',
    description: 'Classic burst-fire assault rifle. High accuracy and damage at range, but requires precision.',
    availableAttachments: ['Muzzle', 'Barrel', 'Optic', 'Stock', 'Perk', 'Laser', 'Underbarrel', 'Ammunition', 'Rear Grip'],
    scale: 1.3,
    multipliers: {
      head: 1.4,
      chest: 1.4,
      stomach: 1.1,
      upperArm: 1.15,
      lowerArm: 1.2,
      legs: 1.0
    },
    ranges: [
      { distance: 20, baseDamage: 30 },
      { distance: 40, baseDamage: 27 },
      { distance: 999, baseDamage: 24 }
    ],
    adsSpread: { max: 14, initial: 7 },
    hipfireSpread: { max: 250, initial: 110 },
    fireInterval: 73,
    adsTime: 260,
    movementSpeed: 4.75,
    sprintSpeed: 6.18,
    adsMovementSpeed: 2.95,
    sprintToFire: 170,
    magCapacity: 30,
    reloadTime: 1.48,
    emptyReloadTime: 1.50,
    hitFlinch: 0.5,
    bulletImpact: { base: 1.10, bonus: 0.66 },
    verticalRecoil: 25,
    horizontalRecoil: 15,
    burstStats: {
      shotsPerBurst: 3,
      fireIntervalInBurst: 73,
      delayBetweenBursts: 200
    }
  },
  {
    id: 'ak117',
    name: 'AK117',
    category: 'Assault Rifle',
    image: '/images/assault rifle/ak117.png',
    description: 'High fire rate assault rifle with manageable recoil. Excellent for close to mid-range engagements.',
    availableAttachments: ['Muzzle', 'Barrel', 'Optic', 'Stock', 'Perk', 'Laser', 'Underbarrel', 'Ammunition', 'Rear Grip'],
    scale: 1.4,
    multipliers: {
      head: 1.2,
      chest: 1.1,
      stomach: 1.0,
      upperArm: 1.0,
      lowerArm: 1.0,
      legs: 0.9
    },
    ranges: [
      { distance: 10, baseDamage: 25 },
      { distance: 20, baseDamage: 22 },
      { distance: 30, baseDamage: 18 },
      { distance: 999, baseDamage: 15 }
    ],
    adsSpread: { max: 18, initial: 9 },
    hipfireSpread: { max: 240, initial: 105 },
    fireInterval: 77,
    adsTime: 240,
    movementSpeed: 4.80,
    sprintSpeed: 6.20,
    adsMovementSpeed: 3.10,
    sprintToFire: 150,
    magCapacity: 30,
    reloadTime: 1.40,
    emptyReloadTime: 1.60,
    hitFlinch: 0.7,
    bulletImpact: { base: 0.90, bonus: 0.50 },
    verticalRecoil: 35,
    horizontalRecoil: 25
  }
];
