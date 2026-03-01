import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { useLeagues } from '../../Context/LeagueContext';
import Button from '../Common/Button';
import Input from '../Common/Input';
import Card from '../Common/Card';

const CreateLeague = () => {
  const [leagueName, setLeagueName] = useState('');
  const [createdLeague, setCreatedLeague] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const { createLeague } = useLeagues();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!leagueName.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const league = await createLeague(leagueName);
      setCreatedLeague(league);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(createdLeague.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (createdLeague) {
    return (
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => navigate('/leagues')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Leagues
        </button>

        <Card className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">League Created!</h1>
          <p className="text-gray-600 mb-8">Share this code with friends to invite them</p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">League Code</p>
            <div className="flex items-center justify-center space-x-3">
              <span className="text-3xl font-bold text-epl-purple tracking-wider">
                {createdLeague.code}
              </span>
              <button 
                onClick={copyCode}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {copied ? <Check className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5 text-gray-600" />}
              </button>
            </div>
          </div>

          <div className="flex justify-center space-x-3">
            <Button onClick={() => navigate(`/leagues/${createdLeague.id}`)}>
              Go to League
            </Button>
            <Button variant="secondary" onClick={() => navigate('/leagues')}>
              Done
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate('/leagues')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Leagues
      </button>

      <Card>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New League</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="League Name"
            value={leagueName}
            onChange={(e) => setLeagueName(e.target.value)}
            placeholder="e.g., Office Premier League"
            required
            helperText="Choose a name that your friends will recognize"
          />

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex space-x-3">
            <Button 
              type="submit" 
              loading={loading}
              disabled={!leagueName.trim()}
            >
              Create League
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => navigate('/leagues')}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreateLeague;