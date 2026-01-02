import './GamePage.css';
import * as El from '../../utils/dom/index.ts';
import { loadCurrentRound, getCurrentSentenceText } from '../../api/levelApi.ts';
import createCards from '../../utils/cards/createCards.ts';
import applyCardSizes from '../../utils/cards/applyCardSizes.ts';
import shuffleCards from '../../utils/cards/shuffleCards.ts';
import moveCardOnClick from '../../utils/cards/moveCard.ts';

const GamePage = () => {
  const page = El.div({ className: 'page game', text: 'Loading...' });

  loadCurrentRound()
    .then((round) => {
      page.setText('');
      const sentence = getCurrentSentenceText(round);
      const sourceContainer = El.div({ className: 'cards-source' });
      const resultContainer = El.div({ className: 'cards-result' });
      const cards = createCards(sentence);
      const shuffledCards = shuffleCards(cards);
      shuffledCards.forEach((card) => {
        moveCardOnClick(card, sourceContainer, resultContainer);
        sourceContainer.append(card);
      });
      page.append(El.h1({ text: round.levelData.name }));
      page.append(El.div({ className: 'cards-container' }, resultContainer, sourceContainer));
      applyCardSizes(sentence, cards, sourceContainer);
    })
    .catch(() => {
      page.setText('Error loading data');
    });

  return page;
};

export default GamePage;
