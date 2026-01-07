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
export const lvlKey = 'currentLevel';
export const rndKey = 'currentRound';
export const senKey = 'currentSentence';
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

export const loadLvlCur = async () => {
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

export const getRndCur = () => {
  if (!lvlCache) throw new Error('Level not loaded');
  const rndNum = getRndNum();
  const rnd = lvlCache.rounds[rndNum - 1];
  if (!rnd) throw new Error('Round not found');
  return rnd;
};

export const getSenCur = () => {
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

export const getSenId = () => {
  const rnd = getRndCur();
  const sen = getSenCur().trim();
  const word = rnd.words.find((w) => w.textExample.trim() === sen);
  return word ? word.id : null;
};

export const getSenById = (id: number): string => {
  const lvl = getLvlCache();
  if (!lvl) return 'Sentence not found';
  const word = lvl.rounds.flatMap((rnd) => rnd.words).find((w) => w.id === id);
  return word ? word.textExample : 'Sentence not found';
};
