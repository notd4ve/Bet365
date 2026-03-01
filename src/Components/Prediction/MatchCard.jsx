import React, { useState, useEffect } from 'react';
import { Lock, Check, X, Minus } from 'lucide-react';
import { useMatches } from '../../Context/MatchContext';
import { usePredictions } from '../../Context/PredictionContext';
import { getTeamById } from '../../Data/MockTeams';
import { formatMatchTime, isMatchLocked, getTimeUntilKickoff } from '../../Utils/DateUtils';
import { calculatePoints, getPointsBadgeClass } from '../../Utils/Scoring';
import Card from '../Common/Card';
import Button from '../Common/Button';
import Badge from '../Common/Badge';

const MatchCard = ({ match }) => {
  const { getMatchById } = useMatches();
  const { getPredictionForMatch, savePrediction } = usePredictions();
  const [homeScore, setHomeScore] = useState('');
  const [awayScore, setAwayScore] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const homeTeam = getTeamById(match.homeTeamId);
  const awayTeam = getTeamById(match.awayTeamId);
  const prediction = getPredictionForMatch(match.id);
  const locked = isMatchLocked(match.kickoffTime);
  const isFinished = match.status === 'finished';

  useEffect(() => {
    if (prediction) {
      setHomeScore(prediction.predictedHome.toString());
      setAwayScore(prediction.predictedAway.toString());
    }
  }, [prediction]);

  const handleSave = async () => {
    if (!homeScore || !awayScore) return;
    
    setSaving(true);
    try {
      await savePrediction(match.id, match.gameweekId, homeScore, awayScore);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to save prediction:', err);
    } finally {
      setSaving(false);
    }
  };

  const canPredict = !locked && !isFinished;
  const showActualScore = isFinished && match.homeScore !== null;

  return (
    <Card className={`${locked ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Teams */}
        <div className="flex items-center justify-between md:justify-start md:space-x-8 flex-1">
          <div className="flex items-center space-x-3">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: homeTeam?.color || '#ccc' }}
            >
              {homeTeam?.shortName}
            </div>
            <span className="font-semibold text-gray-900">{homeTeam?.name}</span>
          </div>
          
          <span className="text-gray-400 font-bold">VS</span>
          
          <div className="flex items-center space-x-3">
            <span className="font-semibold text-gray-900">{awayTeam?.name}</span>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: awayTeam?.color || '#ccc' }}
            >
              {awayTeam?.shortName}
            </div>
          </div>
        </div>

        {/* Status & Prediction */}
        <div className="flex items-center space-x-4">
          {/* Actual Score (if finished) */}
          {showActualScore && (
            <div className="text-center px-4 py-2 bg-gray-100 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Final Score</p>
              <p className="text-xl font-bold text-gray-900">
                {match.homeScore} - {match.awayScore}
              </p>
            </div>
          )}

          {/* Prediction Input or Display */}
          <div className="flex items-center space-x-2">
            {canPredict ? (
              <>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={homeScore}
                  onChange={(e) => setHomeScore(e.target.value)}
                  className="w-16 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:border-epl-purple focus:outline-none"
                  placeholder="-"
                />
                <span className="text-gray-400 font-bold">-</span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={awayScore}
                  onChange={(e) => setAwayScore(e.target.value)}
                  className="w-16 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:border-epl-purple focus:outline-none"
                  placeholder="-"
                />
                <Button 
                  onClick={handleSave}
                  loading={saving}
                  disabled={!homeScore || !awayScore}
                  size="sm"
                  className="ml-2"
                >
                  {saved ? <Check className="h-4 w-4" /> : 'Save'}
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                {prediction ? (
                  <>
                    <div className="text-center px-4 py-2 bg-epl-purple/10 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Your Prediction</p>
                      <p className="text-xl font-bold text-epl-purple">
                        {prediction.predictedHome} - {prediction.predictedAway}
                      </p>
                    </div>
                    {prediction.points !== null && (
                      <Badge variant={prediction.points === 3 ? 'exact' : prediction.points === 1 ? 'outcome' : 'default'}>
                        +{prediction.points} pts
                      </Badge>
                    )}
                  </>
                ) : (
                  <div className="flex items-center text-gray-500">
                    <Minus className="h-5 w-5 mr-2" />
                    <span>No prediction</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Lock Status */}
          <div className="text-right min-w-[100px]">
            {locked ? (
              <div className="flex items-center text-gray-500">
                <Lock className="h-4 w-4 mr-1" />
                <span className="text-sm">Locked</span>
              </div>
            ) : (
              <div className="text-sm">
                <p className="text-epl-purple font-medium">Open</p>
                <p className="text-gray-500">{getTimeUntilKickoff(match.kickoffTime)}</p>
              </div>
            )}
            <p className="text-xs text-gray-400 mt-1">
              {formatMatchTime(match.kickoffTime)}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MatchCard;