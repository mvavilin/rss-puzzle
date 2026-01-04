import './WordCard.css';
import * as El from '../../utils/dom/index.ts';
import type BaseComponent from '../../utils/dom/BaseElement.ts';

const WordCard = (word: string): BaseComponent<'div'> => {
  const textNode = El.span({ className: 'card-text', text: word });
  const card = El.div({ className: 'card puzzle' }, textNode);
  return card;
};

export default WordCard;
