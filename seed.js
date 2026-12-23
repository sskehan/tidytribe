// Tidy Tribe — made-up example data, only loaded if an adult taps "Set up Tidy Tribe" on an empty database.
// This file is public: never put real chores, medicines, balances or arrangements here. The real ones live in Firebase.
// Everything here can be changed later inside the app (Admin > Manage).
const ALL = [0, 1, 2, 3, 4, 5, 6];

export const SEED_CONFIG = {
  version: 1,
  appName: 'Tidy Tribe',
  pointsPerDollar: 100,          // 1,000 points = $10
  cashOutLot: 1000,              // cash outs in $10 lots
  houses: {
    home: { name: 'Home', admins: ['shaun', 'lyndsey', 'heidi'] }
  },
  adults: {
    shaun: { name: 'Shaun' },
    lyndsey: { name: 'Lyndsey' },
    heidi: { name: 'Heidi' }
  },
  // The colours are also used on the sign-in screen, so keep these three entries.
  kids: {
    alex: { name: 'Alex', custody: 'fixed', house: 'home', colour: '#1D4ED8', simple: false },
    emma: { name: 'Emma', custody: 'fixed', house: 'home', colour: '#C2410C', simple: false },
    brooke: { name: 'Brooke', custody: 'fixed', house: 'home', colour: '#7C3AED', simple: false }
  },
  custody: { anchor: '2026-01-04T12:00', firstHouse: 'home', secondHouse: 'home' },
  overrides: [],
  terms: [
    { start: '2026-02-02', end: '2026-04-02' },
    { start: '2026-04-22', end: '2026-07-03' },
    { start: '2026-07-21', end: '2026-09-25' },
    { start: '2026-10-13', end: '2026-12-17' },
    { start: '2027-02-03', end: '2027-04-09' },
    { start: '2027-04-29', end: '2027-07-02' },
    { start: '2027-07-20', end: '2027-09-24' },
    { start: '2027-10-11', end: '2027-12-17' }
  ],
  publicHolidays: [
    '2026-01-01', '2026-01-26', '2026-04-03', '2026-04-04', '2026-04-05', '2026-04-06', '2026-04-25',
    '2026-06-08', '2026-10-05', '2026-12-25', '2026-12-26', '2026-12-28',
    '2027-01-01', '2027-01-26', '2027-03-26', '2027-03-27', '2027-03-28', '2027-03-29', '2027-04-25',
    '2027-06-14', '2027-10-04', '2027-12-25', '2027-12-26', '2027-12-27', '2027-12-28'
  ],
  pupilFreeDays: [],
  abPresets: ['Offering to help', 'Helped without being asked', 'Helping a brother or sister', 'Being kind to someone', 'Extra effort at school'],
  magic: { pts: 10, from: '20:00', to: '22:00', streakDays: 30, kids: [] },
  owner: 'shaun',
  penalty: { on: true, pct: 50, pts: 50, floor: true, kids: [] },
  pins: {}
};

function c(id, name, group, due, pts, kids, house, extra) {
  return Object.assign({ id, name, group, due, pts, kids, house, days: ALL, rotate: false, rotateOffset: 0, schoolOnly: false, active: true }, extra || {});
}

const EVERYONE = ['alex', 'emma', 'brooke'];
export const SEED_CHORES = [
  c('example-teeth', 'Brush teeth', 'morning', '08:30', 2, EVERYONE, 'home'),
  c('example-bed', 'Make bed', 'morning', '08:30', 5, EVERYONE, 'home'),
  c('example-table', 'Set the table', 'evening', '18:00', 5, EVERYONE, 'home'),
  c('example-rubbish', 'Take out rubbish', 'household', '20:00', 5, EVERYONE, 'home', { rotate: 'turns' })
];

// Whose turn it is first for the 'turns' chores
export const SEED_TURNS = { 'example-rubbish': 'alex' };

export const SEED_REWARDS = [
  { id: 'icecream', name: 'Ice cream', pts: 175, icon: 'icecream', active: true },
  { id: 'screentime', name: 'Extra screen time', pts: 500, icon: 'screen', active: true }
];

export const SEED_BALANCES = {
  alex: { points: 0, lastOp: 'opening', stars: {} },
  emma: { points: 0, lastOp: 'opening', stars: {} },
  brooke: { points: 0, lastOp: 'opening', stars: {} }
};
