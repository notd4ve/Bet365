import React, { useState, useEffect } from 'react';
import { Trophy, Medal } from 'lucide-react';
import { usePredictions } from '../../Context/PredictionContext';
import Card from '../Common/Card';

const GlobalLeaderboard = () => {
  const { getPredictions } = usePredictions();
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const users = data.users || [];
    
    // Calculate total points for each user
    const userPoints = users.map(user => {
      const predictions = getPredictions().filter(p => p.userId === user.id && p.points !== null);
      const totalPoints = predictions.reduce((sum, p) => sum + p.points, 0);
      return {
        id: user.id,
        username: user.username,
        points: totalPoints,
        predictions: predictions.length
      };
    });

    // Sort by points
    const sorted = userPoints.sort((a, b) => b.points - a.points);
    setLeaderboard(sorted);
  }, [getPredictions]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Global Leaderboard</h1>
        <p className="text-gray-600 mt-1">Top predictors across all leagues</p>
      </div>

      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h2 className="text-xl font-bold text-gray-900">All-Time Rankings</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Rank</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600">Predictions</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600">Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((user, index) => (
                <tr 
                  key={user.id} 
                  className={`border-b border-gray-100 hover:bg-gray-50 ${index < 3 ? 'bg-yellow-50/50' : ''}`}
                >
                  <td className="py-4 px-4">
                    {index === 0 && <span className="text-2xl">🥇</span>}
                    {index === 1 && <span className="text-2xl">🥈</span>}
                    {index === 2 && <span className="text-2xl">🥉</span>}
                    {index > 2 && <span className="text-gray-600 font-medium">#{index + 1}</span>}
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-medium text-gray-900">{user.username}</span>
                  </td>
                  <td className="py-4 px-4 text-center text-gray-600">
                    {user.predictions}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-2xl font-bold text-epl-purple">
                      {user.points}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {leaderboard.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            <Medal className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No predictions yet. Be the first to score!</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default GlobalLeaderboard;