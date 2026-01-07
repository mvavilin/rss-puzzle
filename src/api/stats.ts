export const knownKey = 'knownSentences';
export const unknownKey = 'unknownSentences';

export const addKnown = (id: number) => {
  const data = JSON.parse(localStorage.getItem(knownKey) || '[]');
  if (!data.includes(id)) data.push(id);
  localStorage.setItem(knownKey, JSON.stringify(data));
};

export const addUnknown = (id: number) => {
  const data = JSON.parse(localStorage.getItem(unknownKey) || '[]');
  if (!data.includes(id)) data.push(id);
  localStorage.setItem(unknownKey, JSON.stringify(data));
};

export const getKnown = (): number[] => JSON.parse(localStorage.getItem(knownKey) || '[]');
export const getUnknown = (): number[] => JSON.parse(localStorage.getItem(unknownKey) || '[]');
