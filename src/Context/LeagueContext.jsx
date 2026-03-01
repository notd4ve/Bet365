import React, { createContext, useContext, useState } from 'react';
import { useAuth } from '../Hooks/UseAuth';

const LeagueContext = createContext(null);

export const LeagueProvider = ({ children }) => {
  const { user } = useAuth();
  const [leagues, setLeagues] = useState([]);

  const getAllLeagues = () => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    return data.leagues || [];
  };

  const getUserLeagues = () => {
    if (!user) return [];
    const allLeagues = getAllLeagues();
    return allLeagues.filter(league => league.members.includes(user.id));
  };

  const getLeagueById = (id) => {
    const allLeagues = getAllLeagues();
    return allLeagues.find(l => l.id === parseInt(id));
  };

  const getLeagueByCode = (code) => {
    const allLeagues = getAllLeagues();
    return allLeagues.find(l => l.code === code.toUpperCase());
  };

  const createLeague = async (name) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const newLeague = {
      id: Date.now(),
      name,
      code,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      members: [user.id]
    };
    
    data.leagues = [...(data.leagues || []), newLeague];
    localStorage.setItem('epl_app_data', JSON.stringify(data));
    
    return newLeague;
  };

  const joinLeague = async (code) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const league = data.leagues?.find(l => l.code === code.toUpperCase());
    
    if (!league) {
      throw new Error('League not found');
    }
    if (league.members.includes(user.id)) {
      throw new Error('Already a member');
    }
    
    league.members.push(user.id);
    localStorage.setItem('epl_app_data', JSON.stringify(data));
    
    return league;
  };

  const getLeagueMembers = (leagueId) => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const league = data.leagues?.find(l => l.id === parseInt(leagueId));
    if (!league) return [];
    
    return league.members.map(memberId => {
      const member = data.users?.find(u => u.id === memberId);
      return member ? { id: member.id, username: member.username, totalPoints: member.totalPoints } : null;
    }).filter(Boolean);
  };

  return (
    <LeagueContext.Provider value={{
      getUserLeagues,
      getLeagueById,
      getLeagueByCode,
      createLeague,
      joinLeague,
      getLeagueMembers,
      getAllLeagues
    }}>
      {children}
    </LeagueContext.Provider>
  );
};

export const useLeagues = () => {
  const context = useContext(LeagueContext);
  if (!context) throw new Error('useLeagues must be used within LeagueProvider');
  return context;
};