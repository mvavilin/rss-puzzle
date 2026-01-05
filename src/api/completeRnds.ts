export const completedRndsKey = 'completedRounds';

const getCompletedRnds = (): string[] => {
  const data = localStorage.getItem(completedRndsKey);
  if (!data) {
    localStorage.setItem(completedRndsKey, JSON.stringify([]));
    return [];
  }
  try {
    return JSON.parse(data);
  } catch {
    localStorage.setItem(completedRndsKey, JSON.stringify([]));
    return [];
  }
};

export const isRndCompleted = (roundId: string) => {
  const rounds = getCompletedRnds();
  return rounds.includes(roundId);
};

export const addCompletedRnd = (roundId: string) => {
  const rounds = getCompletedRnds();
  if (!rounds.includes(roundId)) {
    rounds.push(roundId);
    localStorage.setItem(completedRndsKey, JSON.stringify(rounds));
  }
};
