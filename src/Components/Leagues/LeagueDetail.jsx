import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Users, Crown } from 'lucide-react';
import { useLeagues } from '../../Context/LeagueContext';
import { usePredictions } from '../../Context/PredictionContext';
import Card from '../Common/Card';
import Badge from '../Common/Badge';

const LeagueDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getLeagueById, getLeagueMembers } = useLeagues();
  const { getUserTotalPoints } = usePredictions();
  
  const league = getLeagueById(id);
  const members = getLeagueMembers(id);

  if (!league) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">League not found</h2>
        <button 
          onClick={() => navigate('/leagues')}
          className="mt-4 text-epl-purple hover:underline"
        >
          Back to My Leagues
        </button>
      </div>
    );
  }

  // Sort members by points
  const sortedMembers = [...members].sort((a, b) => {
    const pointsA = getUserTotalPoints(a.id);
    const pointsB = getUserTotalPoints(b.id);
    return pointsB - pointsA;
  });

  return (
    <div className="space-y-6">
      <button 
        onClick={() => navigate('/leagues')}
        className="flex items-center text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to My Leagues
      </button>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{league.name}</h1>
          <div className="flex items-center space-x-4 mt-2 text-gray-600">
            <span className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              {members.length} members
            </span>
            <Badge variant="primary">Code: {league.code}</Badge>
          </div>
        </div>
        <Link to="/gameweek">
          <button className="btn-primary">
            Make Predictions
          </button>
        </Link>
      </div>

      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h2 className="text-xl font-bold text-gray-900">League Standings</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Rank</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600">Points</th>
              </tr>
            </thead>
            <tbody>
              {sortedMembers.map((member, index) => (
                <tr 
                  key={member.id} 
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-4 px-4">
                    {index === 0 && <span className="text-2xl">🥇</span>}
                    {index === 1 && <span className="text-2xl">🥈</span>}
                    {index === 2 && <span className="text-2xl">🥉</span>}
                    {index > 2 && <span className="text-gray-600 font-medium">#{index + 1}</span>}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center">
                      {member.id === league.createdBy && (
                        <Crown className="h-4 w-4 text-yellow-500 mr-2" />
                      )}
                      <span className="font-medium text-gray-900">{member.username}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-2xl font-bold text-epl-purple">
                      {getUserTotalPoints(member.id)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {members.length === 1 && (
          <div className="text-center py-8 text-gray-600">
            <p>You're the only member here!</p>
            <p className="text-sm mt-1">Share code <strong>{league.code}</strong> to invite friends</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default LeagueDetail;