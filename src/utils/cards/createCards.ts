import * as El from '../dom/index.ts';

const createCards = (sentence: string) => {
  const words = sentence.split(' ');
  return words.map((word) => El.div({ className: 'card', text: word }));
};

export default createCards;
