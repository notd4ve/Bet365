import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users, ChevronRight, Trophy } from 'lucide-react';
import { useLeagues } from '../../Context/LeagueContext';
import Button from '../Common/Button';
import Card from '../Common/Card';
import Badge from '../Common/Badge';

const LeagueList = () => {
  const { getUserLeagues } = useLeagues();
  const leagues = getUserLeagues();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Leagues</h1>
          <p className="text-gray-600 mt-1">Compete with friends in private leagues</p>
        </div>
        <div className="flex space-x-3">
          <Link to="/leagues/join">
            <Button variant="secondary">Join League</Button>
          </Link>
          <Link to="/leagues/create">
            <Button>
              <Plus className="h-5 w-5 mr-2" />
              Create League
            </Button>
          </Link>
        </div>
      </div>

      {leagues.length === 0 ? (
        <Card className="text-center py-12">
          <Trophy className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No leagues yet</h3>
          <p className="text-gray-600 mb-6">Create a league or join one with a code</p>
          <div className="flex justify-center space-x-3">
            <Link to="/leagues/create">
              <Button>Create League</Button>
            </Link>
            <Link to="/leagues/join">
              <Button variant="secondary">Join League</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {leagues.map(league => (
            <Link key={league.id} to={`/leagues/${league.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-epl-purple/10 p-3 rounded-lg">
                    <Trophy className="h-6 w-6 text-epl-purple" />
                  </div>
                  <Badge variant="primary">{league.code}</Badge>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{league.name}</h3>
                <div className="flex items-center text-gray-600 text-sm">
                  <Users className="h-4 w-4 mr-1" />
                  {league.members.length} members
                </div>
                <div className="mt-4 flex items-center text-epl-purple text-sm font-medium">
                  View League <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeagueList;