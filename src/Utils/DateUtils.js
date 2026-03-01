import { format, isPast, isFuture, differenceInMinutes } from 'date-fns';

export const formatMatchTime = (dateString) => {
  const date = new Date(dateString);
  return format(date, 'MMM d, yyyy • h:mm a');
};

export const formatGameweekDate = (dateString) => {
  const date = new Date(dateString);
  return format(date, 'MMMM d, yyyy');
};

export const isMatchLocked = (kickoffTime) => {
  return isPast(new Date(kickoffTime));
};

export const getTimeUntilKickoff = (kickoffTime) => {
  const now = new Date();
  const kickoff = new Date(kickoffTime);
  const diffMinutes = differenceInMinutes(kickoff, now);
  
  if (diffMinutes < 0) return 'Started';
  if (diffMinutes < 60) return `${diffMinutes}m`;
  if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h`;
  return `${Math.floor(diffMinutes / 1440)}d`;
};

export const getCurrentGameweek = (gameweeks) => {
  const now = new Date();
  return gameweeks.find(gw => {
    const start = new Date(gw.startDate);
    const end = new Date(gw.endDate);
    return now >= start && now <= end;
  }) || gameweeks[0];
};