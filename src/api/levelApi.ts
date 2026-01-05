export interface Word {
  id: number;
  word: string;
  wordTranslate: string;
  textExample: string;
  textExampleTranslate: string;
  audioExample: string;
}
export interface Round {
  levelData: {
    id: string;
    name: string;
    imageSrc: string;
    cutSrc: string;
    author: string;
    year: string;
  };
  words: Word[];
}
export interface Level {
  rounds: Round[];
  roundsCount: number;
}

const baseUrl = 'https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/data';
export const baseImgUrl = 'https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/images';
const lvlKey = 'currentLevel';
const rndKey = 'currentRound';
const senKey = 'currentSentence';
export const lvlCacheKey = 'currentLevelData';

let lvlCache: Level | null = null;
const loadCache = () => {
  const cached = localStorage.getItem(lvlCacheKey);
  if (cached) {
    try {
      lvlCache = JSON.parse(cached);
    } catch {
      throw new Error('Invalid level cache');
    }
  }
};
loadCache();

export const getLvlCache = (): Level | null => {
  if (lvlCache) return lvlCache;
  return null;
};
export const getLvlNum = (): number => Number(localStorage.getItem(lvlKey) || 1);
export const getRndNum = (): number => Number(localStorage.getItem(rndKey) || 1);
export const setRndNum = (num: number) => localStorage.setItem(rndKey, String(num));
export const getSenNum = (): number => Number(localStorage.getItem(senKey) || 1);
export const setSenNum = (num: number) => localStorage.setItem(senKey, String(num));

export const loadLvlCur = async (): Promise<Level> => {
  if (lvlCache) return lvlCache;
  const lvlNum = getLvlNum();
  const res = await fetch(`${baseUrl}/wordCollectionLevel${lvlNum}.json`);
  if (!res.ok) throw new Error('Failed to fetch level');
  const data: Level = await res.json();
  localStorage.setItem(lvlCacheKey, JSON.stringify(data));
  lvlCache = data;
  return data;
};

export const setLvlNum = async (num: number) => {
  localStorage.setItem(lvlKey, String(num));
  lvlCache = null;
  try {
    await loadLvlCur();
  } catch {
    throw new Error('Cannot load level');
  }
};

export const getRndCur = (): Round => {
  if (!lvlCache) throw new Error('Level not loaded');
  const rndNum = getRndNum();
  const rnd = lvlCache.rounds[rndNum - 1];
  if (!rnd) throw new Error('Round not found');
  return rnd;
};

export const getSenCur = (): string => {
  const rnd = getRndCur();
  const idx = getSenNum() - 1;
  const sen = rnd.words[idx]?.textExample;
  if (!sen) {
    setSenNum(1);
    if (!rnd.words[0]) throw new Error('Round empty');
    return rnd.words[0].textExample;
  }
  return sen;
};
