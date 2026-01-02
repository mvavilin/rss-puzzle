const baseUrl = 'https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/data';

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

export interface LevelResponse {
  rounds: Round[];
  roundsCount: number;
}

const levelStorageKey = 'currentLevel';
const roundStorageKey = 'currentRound';
const sentenceStorageKey = 'currentSentence';

export const getCurrentLevelNumber = (): number => {
  const level = localStorage.getItem(levelStorageKey);
  return level ? Number(level) : 1;
};

export const setCurrentLevelNumber = (level: number): void => {
  localStorage.setItem(levelStorageKey, String(level));
};

export const getCurrentRoundNumber = (): number => {
  const round = localStorage.getItem(roundStorageKey);
  return round ? Number(round) : 1;
};

export const setCurrentRoundNumber = (round: number): void => {
  localStorage.setItem(roundStorageKey, String(round));
};

export const getCurrentSentenceNumber = (): number => {
  const sentence = localStorage.getItem(sentenceStorageKey);
  return sentence ? Number(sentence) : 1;
};

export const setCurrentSentenceNumber = (sentence: number): void => {
  localStorage.setItem(sentenceStorageKey, String(sentence));
};

export const loadLevelData = async (level: number): Promise<LevelResponse> => {
  const response = await fetch(`${baseUrl}/wordCollectionLevel${level}.json`);
  if (!response.ok) {
    throw new Error(`Failed to load puzzle data for level ${level}`);
  }
  const data: LevelResponse = await response.json();
  return data;
};

export const loadCurrentRound = async (): Promise<{ round: Round; roundsCount: number }> => {
  const levelNumber = getCurrentLevelNumber();
  const roundNumber = getCurrentRoundNumber();
  const levelData = await loadLevelData(levelNumber);
  const round = levelData.rounds[roundNumber - 1];
  if (!round) {
    throw new Error(`Round ${roundNumber} not found in level ${levelNumber}`);
  }
  return { round, roundsCount: levelData.rounds.length };
};

export const getLevelFromRound = (round: Round): number => {
  const idParts = round.levelData.id.split('_');
  return Number(idParts[0]);
};

export const getCurrentSentenceText = (round: Round): string => {
  const index = getCurrentSentenceNumber() - 1;
  const sentence = round.words[index]?.textExample;
  if (!sentence) {
    setCurrentSentenceNumber(1);
    const first = round.words[0];
    if (!first) {
      throw new Error('Round contains no words');
    }
    return first.textExample;
  }
  return sentence;
};
