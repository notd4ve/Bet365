import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";
import { LeagueProvider } from "./Context/LeagueContext";
import { MatchProvider } from "./Context/MatchContext";
import { PredictionProvider } from "./Context/PredictionContext";
import { useAuth } from "./Hooks/UseAuth";
import Layout from "./Components/Layout/Layout";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import GameweekView from "./Components/Predictions/GameweekView";
import LeagueList from "./Components/Leagues/LeagueList";
import CreateLeague from "./Components/Leagues/CreateLeague";
import JoinLeague from "./Components/Leagues/JoinLeague";
import LeagueDetail from "./Components/Leagues/LeagueDetail";
import GlobalLeaderboard from "./Components/Leaderboards/GlobalLeaderboard";
import "./styles.css";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-epl-purple"></div>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-epl-purple"></div>
      </div>
    );
  }

  return !user ? children : <Navigate to="/gameweek" />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/gameweek" />} />
        <Route path="gameweek" element={<GameweekView />} />
        <Route path="leagues" element={<LeagueList />} />
        <Route path="leagues/create" element={<CreateLeague />} />
        <Route path="leagues/join" element={<JoinLeague />} />
        <Route path="leagues/:id" element={<LeagueDetail />} />
        <Route path="leaderboard" element={<GlobalLeaderboard />} />
      </Route>
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <LeagueProvider>
        <MatchProvider>
          <PredictionProvider>
            <Router>
              <AppRoutes />
            </Router>
          </PredictionProvider>
        </MatchProvider>
      </LeagueProvider>
    </AuthProvider>
  );
};

export default App;
