/**
 * Calculate points for a prediction
 * @param {number} predictedHome - Predicted home goals
 * @param {number} predictedAway - Predicted away goals
 * @param {number} actualHome - Actual home goals
 * @param {number} actualAway - Actual away goals
 * @returns {number} - Points earned (3 for exact, 1 for correct outcome, 0 for wrong)
 */
export const calculatePoints = (predictedHome, predictedAway, actualHome, actualAway) => {
  // Exact score match
  if (predictedHome === actualHome && predictedAway === actualAway) {
    return 3;
  }
  
  // Determine outcomes
  const predictedOutcome = predictedHome > predictedAway ? 'home' : 
                          predictedHome < predictedAway ? 'away' : 'draw';
  const actualOutcome = actualHome > actualAway ? 'home' : 
                       actualHome < actualAway ? 'away' : 'draw';
  
  // Correct outcome (win/draw/loss)
  if (predictedOutcome === actualOutcome) {
    return 1;
  }
  
  // Wrong prediction
  return 0;
};

/**
 * Get outcome label
 */
export const getOutcomeLabel = (home, away) => {
  if (home > away) return 'Home Win';
  if (home < away) return 'Away Win';
  return 'Draw';
};

/**
 * Format points with badge style
 */
export const getPointsBadgeClass = (points) => {
  if (points === 3) return 'badge-exact';
  if (points === 1) return 'badge-outcome';
  return 'badge-wrong';
};