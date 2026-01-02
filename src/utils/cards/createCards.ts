import BaseComponent from '../dom/BaseElement.ts';
import WordCard from '../../components/WordCard/WordCard.ts';

const createCards = (sentence: string): BaseComponent<'div'>[] => {
  const words = sentence.split(' ');
  return words.map((word) => WordCard(word));
};

export default createCards;
