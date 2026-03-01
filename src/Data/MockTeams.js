export const eplTeams = [
  { id: 1, name: 'Arsenal', shortName: 'ARS', color: '#ef4444' },
  { id: 2, name: 'Aston Villa', shortName: 'AVL', color: '#8b5cf6' },
  { id: 3, name: 'Bournemouth', shortName: 'BOU', color: '#dc2626' },
  { id: 4, name: 'Brentford', shortName: 'BRE', color: '#f97316' },
  { id: 5, name: 'Brighton', shortName: 'BHA', color: '#06b6d4' },
  { id: 6, name: 'Chelsea', shortName: 'CHE', color: '#3b82f6' },
  { id: 7, name: 'Crystal Palace', shortName: 'CRY', color: '#6366f1' },
  { id: 8, name: 'Everton', shortName: 'EVE', color: '#1d4ed8' },
  { id: 9, name: 'Fulham', shortName: 'FUL', color: '#000000' },
  { id: 10, name: 'Ipswich Town', shortName: 'IPS', color: '#dc2626' },
  { id: 11, name: 'Leicester City', shortName: 'LEI', color: '#1d4ed8' },
  { id: 12, name: 'Liverpool', shortName: 'LIV', color: '#dc2626' },
  { id: 13, name: 'Man City', shortName: 'MCI', color: '#60a5fa' },
  { id: 14, name: 'Man United', shortName: 'MUN', color: '#dc2626' },
  { id: 15, name: 'Newcastle', shortName: 'NEW', color: '#1f2937' },
  { id: 16, name: "Nott'm Forest", shortName: 'NFO', color: '#dc2626' },
  { id: 17, name: 'Southampton', shortName: 'SOU', color: '#dc2626' },
  { id: 18, name: 'Tottenham', shortName: 'TOT', color: '#f8fafc' },
  { id: 19, name: 'West Ham', shortName: 'WHU', color: '#7c3aed' },
  { id: 20, name: 'Wolves', shortName: 'WOL', color: '#f97316' }
];

export const getTeamById = (id) => eplTeams.find(t => t.id === id);
export const getTeamByName = (name) => eplTeams.find(t => t.name === name);