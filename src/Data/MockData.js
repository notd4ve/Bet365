import { eplTeams } from './MockTeams';
import { mockMatches, mockGameweeks } from './MockMatches';

// Initial mock data for localStorage seeding
export const initialMockData = {
  users: [
    { id: 1, username: 'demo_user', email: 'demo@example.com', password: 'password123', totalPoints: 45 },
    { id: 2, username: 'football_fan', email: 'fan@example.com', password: 'password123', totalPoints: 38 },
    { id: 3, username: 'soccer_pro', email: 'pro@example.com', password: 'password123', totalPoints: 52 },
    { id: 4, username: 'epl_king', email: 'king@example.com', password: 'password123', totalPoints: 41 }
  ],
  
  leagues: [
    { 
      id: 1, 
      name: 'Premier Predictors', 
      code: 'PREM123', 
      createdBy: 1, 
      createdAt: new Date(Date.now() - 30*24*60*60*1000).toISOString(),
      members: [1, 2, 3]
    },
    { 
      id: 2, 
      name: 'Work League', 
      code: 'WORK456', 
      createdBy: 2, 
      createdAt: new Date(Date.now() - 15*24*60*60*1000).toISOString(),
      members: [2, 1, 4]
    }
  ],
  
  predictions: [
    // GW25 - Finished matches with predictions
    { id: 1, userId: 1, matchId: 101, gameweekId: 25, predictedHome: 2, predictedAway: 1, points: 0 },
    { id: 2, userId: 1, matchId: 102, gameweekId: 25, predictedHome: 2, predictedAway: 0, points: 3 },
    { id: 3, userId: 1, matchId: 103, gameweekId: 25, predictedHome: 1, predictedAway: 1, points: 0 },
    { id: 4, userId: 2, matchId: 101, gameweekId: 25, predictedHome: 1, predictedAway: 1, points: 3 },
    { id: 5, userId: 2, matchId: 102, gameweekId: 25, predictedHome: 3, predictedAway: 1, points: 1 },
    
    // GW26 - Mixed
    { id: 6, userId: 1, matchId: 201, gameweekId: 26, predictedHome: 2, predictedAway: 1, points: 1 },
    { id: 7, userId: 1, matchId: 202, gameweekId: 26, predictedHome: 1, predictedAway: 2, points: 0 },
    { id: 8, userId: 1, matchId: 203, gameweekId: 26, predictedHome: 1, predictedAway: 1, points: null },
    { id: 9, userId: 2, matchId: 201, gameweekId: 26, predictedHome: 3, predictedAway: 0, points: 1 },
    { id: 10, userId: 2, matchId: 202, gameweekId: 26, predictedHome: 2, predictedAway: 2, points: 3 },
    { id: 11, userId: 2, matchId: 203, gameweekId: 26, predictedHome: 0, predictedAway: 2, points: null }
  ],
  
  teams: eplTeams,
  matches: mockMatches,
  gameweeks: mockGameweeks
};

// Seed localStorage if empty
export const seedLocalStorage = () => {
  if (!localStorage.getItem('epl_app_data')) {
    localStorage.setItem('epl_app_data', JSON.stringify(initialMockData));
  }
  if (!localStorage.getItem('epl_app_auth')) {
    localStorage.setItem('epl_app_auth', JSON.stringify({ user: null, token: null }));
  }
};