import './GameBoard.css';
import * as El from '../../../utils/dom/index.ts';
import createCards from '../../../utils/cards/createCards.ts';
import applyCardSizes from '../../../utils/cards/applyCardSizes.ts';
import shuffleCards from '../../../utils/cards/shuffleCards.ts';
import moveCardOnClick from '../../../utils/cards/moveCard.ts';

const GameBoard = () => {
  const gameBoard = El.div({ className: 'game-board' });
  const resultContainer = El.div({ className: 'cards-result' });
  const sourceContainer = El.div({ className: 'cards-source' });

  gameBoard.append(resultContainer);
  gameBoard.append(sourceContainer);

  const loadCards = (sentence: string, setEnabled: (enabled: boolean) => void) => {
    const targetContainer = El.div({ className: 'cards-target' });
    resultContainer.append(targetContainer);
    const cards = createCards(sentence);
    const shuffledCards = shuffleCards(cards);
    shuffledCards.forEach((card) => {
      moveCardOnClick(sentence, card, sourceContainer, targetContainer, setEnabled);
      sourceContainer.append(card);
    });
    applyCardSizes(sentence, cards, sourceContainer);
  };

  return { gameBoard, loadCards };
};

export default GameBoard;
