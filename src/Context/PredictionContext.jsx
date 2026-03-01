import React, { createContext, useContext } from 'react';
import { useAuth } from '../Hooks/UseAuth';
import { calculatePoints } from '../Utils/Scoring';

const PredictionContext = createContext(null);

export const PredictionProvider = ({ children }) => {
  const { user, updateUserPoints } = useAuth();

  const getPredictions = () => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    return data.predictions || [];
  };

  const getUserPredictions = (userId = user?.id) => {
    const predictions = getPredictions();
    return predictions.filter(p => p.userId === userId);
  };

  const getPredictionForMatch = (matchId, userId = user?.id) => {
    const predictions = getPredictions();
    return predictions.find(p => p.matchId === parseInt(matchId) && p.userId === userId);
  };

  const getPredictionsByGameweek = (gameweekId, userId = user?.id) => {
    const predictions = getPredictions();
    return predictions.filter(p => p.gameweekId === parseInt(gameweekId) && p.userId === userId);
  };

  const savePrediction = async (matchId, gameweekId, homeScore, awayScore) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const existingIndex = data.predictions?.findIndex(
      p => p.matchId === parseInt(matchId) && p.userId === user.id
    );
    
    const prediction = {
      id: existingIndex >= 0 ? data.predictions[existingIndex].id : Date.now(),
      userId: user.id,
      matchId: parseInt(matchId),
      gameweekId: parseInt(gameweekId),
      predictedHome: parseInt(homeScore),
      predictedAway: parseInt(awayScore),
      points: null // Will be calculated when match finishes
    };
    
    if (existingIndex >= 0) {
      data.predictions[existingIndex] = prediction;
    } else {
      data.predictions = [...(data.predictions || []), prediction];
    }
    
    localStorage.setItem('epl_app_data', JSON.stringify(data));
    return prediction;
  };

  const calculateAndSaveScores = async () => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const matches = data.matches || [];
    const predictions = data.predictions || [];
    
    let updated = false;
    let userNewPoints = 0;
    
    predictions.forEach(prediction => {
      if (prediction.points !== null) return; // Already scored
      
      const match = matches.find(m => m.id === prediction.matchId);
      if (!match || match.status !== 'finished') return;
      if (match.homeScore === null || match.awayScore === null) return;
      
      const points = calculatePoints(
        prediction.predictedHome,
        prediction.predictedAway,
        match.homeScore,
        match.awayScore
      );
      
      prediction.points = points;
      updated = true;
      
      if (prediction.userId === user.id) {
        userNewPoints += points;
      }
    });
    
    if (updated) {
      localStorage.setItem('epl_app_data', JSON.stringify(data));
      if (userNewPoints > 0) {
        const currentPoints = user?.totalPoints || 0;
        updateUserPoints(currentPoints + userNewPoints);
      }
    }
    
    return updated;
  };

  const getUserTotalPoints = (userId) => {
    const predictions = getPredictions();
    return predictions
      .filter(p => p.userId === userId && p.points !== null)
      .reduce((sum, p) => sum + p.points, 0);
  };

  return (
    <PredictionContext.Provider value={{
      getPredictions,
      getUserPredictions,
      getPredictionForMatch,
      getPredictionsByGameweek,
      savePrediction,
      calculateAndSaveScores,
      getUserTotalPoints
    }}>
      {children}
    </PredictionContext.Provider>
  );
};

export const usePredictions = () => {
  const context = useContext(PredictionContext);
  if (!context) throw new Error('usePredictions must be used within PredictionProvider');
  return context;
};