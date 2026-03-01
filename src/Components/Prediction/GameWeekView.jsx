import React, { useState, useEffect } from 'react';
import { useMatches } from '../../Context/MatchContext';
import { usePredictions } from '../../Context/PredictionContext';
import { getCurrentGameweek } from '../../Utils/DateUtils';
import MatchCard from './MatchCard';
import Card from '../Common/Card';
import Button from '../Common/Button';

const GameweekView = () => {
  const { getGameweeks, getMatchesByGameweek, getCurrentGameweek } = useMatches();
  const { calculateAndSaveScores } = usePredictions();
  const [selectedGameweekId, setSelectedGameweekId] = useState(null);
  const [calculating, setCalculating] = useState(false);

  const gameweeks = getGameweeks();
  const currentGameweek = getCurrentGameweek();

  useEffect(() => {
    if (currentGameweek && !selectedGameweekId) {
      setSelectedGameweekId(currentGameweek.id);
    }
  }, [currentGameweek]);

  useEffect(() => {
    // Calculate scores on mount
    handleCalculateScores();
  }, []);

  const handleCalculateScores = async () => {
    setCalculating(true);
    await calculateAndSaveScores();
    setCalculating(false);
  };

  const selectedGameweek = gameweeks.find(g => g.id === selectedGameweekId);
  const matches = selectedGameweekId ? getMatchesByGameweek(selectedGameweekId) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Predictions</h1>
          <p className="text-gray-600 mt-1">Predict match scores to earn points</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={selectedGameweekId || ''}
            onChange={(e) => setSelectedGameweekId(parseInt(e.target.value))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-epl-purple outline-none"
          >
            {gameweeks.map(gw => (
              <option key={gw.id} value={gw.id}>
                {gw.name} {gw.isCurrent && '(Current)'}
              </option>
            ))}
          </select>
          
          <Button 
            variant="secondary" 
            onClick={handleCalculateScores}
            loading={calculating}
          >
            Refresh Scores
          </Button>
        </div>
      </div>

      {selectedGameweek && (
        <div className="bg-epl-purple text-white rounded-lg p-4 flex justify-between items-center">
          <div>
            <h2 className="font-bold text-lg">{selectedGameweek.name}</h2>
            <p className="text-sm text-white/80">
              {new Date(selectedGameweek.startDate).toLocaleDateString()} - {new Date(selectedGameweek.endDate).toLocaleDateString()}
            </p>
          </div>
          {selectedGameweek.isCurrent && (
            <span className="bg-epl-green text-epl-purple px-3 py-1 rounded-full text-sm font-bold">
              Current
            </span>
          )}
        </div>
      )}

      <div className="space-y-4">
        {matches.map(match => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>

      {matches.length === 0 && (
        <Card className="text-center py-12">
          <p className="text-gray-600">No matches found for this gameweek</p>
        </Card>
      )}
    </div>
  );
};

export default GameweekView;