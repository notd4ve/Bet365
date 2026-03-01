import React, { createContext, useContext } from 'react';

const MatchContext = createContext(null);

export const MatchProvider = ({ children }) => {
  const getMatches = () => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    return data.matches || [];
  };

  const getMatchesByGameweek = (gameweekId) => {
    const matches = getMatches();
    return matches.filter(m => m.gameweekId === parseInt(gameweekId));
  };

  const getMatchById = (id) => {
    const matches = getMatches();
    return matches.find(m => m.id === parseInt(id));
  };

  const getGameweeks = () => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    return data.gameweeks || [];
  };

  const getGameweekById = (id) => {
    const gameweeks = getGameweeks();
    return gameweeks.find(g => g.id === parseInt(id));
  };

  const getCurrentGameweek = () => {
    const gameweeks = getGameweeks();
    const now = new Date();
    return gameweeks.find(gw => {
      const start = new Date(gw.startDate);
      const end = new Date(gw.endDate);
      return now >= start && now <= end;
    }) || gameweeks[0];
  };

  return (
    <MatchContext.Provider value={{
      getMatches,
      getMatchesByGameweek,
      getMatchById,
      getGameweeks,
      getGameweekById,
      getCurrentGameweek
    }}>
      {children}
    </MatchContext.Provider>
  );
};

export const useMatches = () => {
  const context = useContext(MatchContext);
  if (!context) throw new Error('useMatches must be used within MatchProvider');
  return context;
};