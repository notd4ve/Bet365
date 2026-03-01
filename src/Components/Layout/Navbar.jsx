import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trophy, Users, LogOut, Menu, X, User } from 'lucide-react';
import { useAuth } from '../../Hooks/UseAuth';
import Button from '../Common/Button';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-epl-purple text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Trophy className="h-8 w-8 text-epl-green" />
              <span className="font-bold text-xl tracking-tight">EPL Predictor</span>
            </Link>
          </div>

          {user && (
            <>
              <div className="hidden md:flex items-center space-x-8">
                <Link to="/gameweek" className="hover:text-epl-green transition-colors">
                  Predictions
                </Link>
                <Link to="/leagues" className="hover:text-epl-green transition-colors">
                  My Leagues
                </Link>
                <Link to="/leaderboard" className="hover:text-epl-green transition-colors">
                  Leaderboard
                </Link>
                <div className="flex items-center space-x-4 border-l border-white/20 pl-6">
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span className="font-medium">{user.username}</span>
                  </div>
                  <div className="bg-epl-green text-epl-purple px-3 py-1 rounded-full text-sm font-bold">
                    {user.totalPoints} pts
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handleLogout}
                    className="text-white hover:bg-white/10"
                  >
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="md:hidden flex items-center">
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-md hover:bg-white/10"
                >
                  {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && user && (
        <div className="md:hidden bg-epl-purple border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link 
              to="/gameweek" 
              className="block px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              Predictions
            </Link>
            <Link 
              to="/leagues" 
              className="block px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              My Leagues
            </Link>
            <Link 
              to="/leaderboard" 
              className="block px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              Leaderboard
            </Link>
            <button 
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-white/10 flex items-center space-x-2"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;