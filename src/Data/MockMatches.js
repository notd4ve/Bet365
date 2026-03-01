import { eplTeams } from './MockTeams';

// Generate realistic match schedule for 3 gameweeks
const generateMatches = () => {
  const matches = [];
  const now = new Date();
  
  // Gameweek 25 - Past (for demo purposes)
  const gw25Start = new Date(now);
  gw25Start.setDate(gw25Start.getDate() - 14);
  
  matches.push(
    { id: 101, gameweekId: 25, homeTeamId: 1, awayTeamId: 13, kickoffTime: new Date(gw25Start).toISOString(), status: 'finished', homeScore: 1, awayScore: 1 },
    { id: 102, gameweekId: 25, homeTeamId: 12, awayTeamId: 19, kickoffTime: new Date(gw25Start.getTime() + 2*60*60*1000).toISOString(), status: 'finished', homeScore: 2, awayScore: 0 },
    { id: 103, gameweekId: 25, homeTeamId: 6, awayTeamId: 2, kickoffTime: new Date(gw25Start.getTime() + 4*60*60*1000).toISOString(), status: 'finished', homeScore: 0, awayScore: 2 },
    { id: 104, gameweekId: 25, homeTeamId: 14, awayTeamId: 7, kickoffTime: new Date(gw25Start.getTime() + 6*60*60*1000).toISOString(), status: 'finished', homeScore: 1, awayScore: 1 },
    { id: 105, gameweekId: 25, homeTeamId: 15, awayTeamId: 11, kickoffTime: new Date(gw25Start.getTime() + 24*60*60*1000).toISOString(), status: 'finished', homeScore: 4, awayScore: 0 }
  );
  
  // Gameweek 26 - Current
  const gw26Start = new Date(now);
  gw26Start.setDate(gw26Start.getDate() - 2);
  
  matches.push(
    { id: 201, gameweekId: 26, homeTeamId: 13, awayTeamId: 14, kickoffTime: new Date(gw26Start).toISOString(), status: 'finished', homeScore: 3, awayScore: 1 },
    { id: 202, gameweekId: 26, homeTeamId: 2, awayTeamId: 12, kickoffTime: new Date(gw26Start.getTime() + 2*60*60*1000).toISOString(), status: 'finished', homeScore: 2, awayScore: 2 },
    { id: 203, gameweekId: 26, homeTeamId: 19, awayTeamId: 6, kickoffTime: new Date(gw26Start.getTime() + 24*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null },
    { id: 204, gameweekId: 26, homeTeamId: 7, awayTeamId: 1, kickoffTime: new Date(gw26Start.getTime() + 26*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null },
    { id: 205, gameweekId: 26, homeTeamId: 11, awayTeamId: 20, kickoffTime: new Date(gw26Start.getTime() + 28*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null }
  );
  
  // Gameweek 27 - Future
  const gw27Start = new Date(now);
  gw27Start.setDate(gw27Start.getDate() + 5);
  
  matches.push(
    { id: 301, gameweekId: 27, homeTeamId: 12, awayTeamId: 6, kickoffTime: gw27Start.toISOString(), status: 'upcoming', homeScore: null, awayScore: null },
    { id: 302, gameweekId: 27, homeTeamId: 1, awayTeamId: 15, kickoffTime: new Date(gw27Start.getTime() + 2*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null },
    { id: 303, gameweekId: 27, homeTeamId: 13, awayTeamId: 2, kickoffTime: new Date(gw27Start.getTime() + 4*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null },
    { id: 304, gameweekId: 27, homeTeamId: 14, awayTeamId: 11, kickoffTime: new Date(gw27Start.getTime() + 6*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null },
    { id: 305, gameweekId: 27, homeTeamId: 20, awayTeamId: 7, kickoffTime: new Date(gw27Start.getTime() + 8*60*60*1000).toISOString(), status: 'upcoming', homeScore: null, awayScore: null }
  );
  
  return matches;
};

export const mockMatches = generateMatches();

export const mockGameweeks = [
  { id: 25, number: 25, name: 'Gameweek 25', startDate: new Date(Date.now() - 14*24*60*60*1000).toISOString(), endDate: new Date(Date.now() - 7*24*60*60*1000).toISOString(), isCurrent: false },
  { id: 26, number: 26, name: 'Gameweek 26', startDate: new Date(Date.now() - 2*24*60*60*1000).toISOString(), endDate: new Date(Date.now() + 5*24*60*60*1000).toISOString(), isCurrent: true },
  { id: 27, number: 27, name: 'Gameweek 27', startDate: new Date(Date.now() + 5*24*60*60*1000).toISOString(), endDate: new Date(Date.now() + 12*24*60*60*1000).toISOString(), isCurrent: false }
];