import { setRndNum, setLvlNum, getLvlCache } from './level.ts';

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

export const resumeProgress = async () => {
  const rounds = getCompletedRnds();
  if (!rounds.length) return;
  const lastId = rounds.at(-1)!;
  const [lvlStr, rndStr] = lastId.split('_');
  const lvl = Number(lvlStr);
  const rnd = Number(rndStr);
  await setLvlNum(lvl);
  const cache = getLvlCache();
  const roundsCount = cache?.rounds.length ?? 1;
  if (rnd < roundsCount) {
    setRndNum(rnd + 1);
    return;
  }
  if (lvl < 6) {
    await setLvlNum(lvl + 1);
    setRndNum(1);
  } else {
    await setLvlNum(1);
    setRndNum(1);
  }
};
