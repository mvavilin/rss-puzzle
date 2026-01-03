import './GameBoard.css';
import * as El from '../../../utils/dom/index.ts';
import {
  attachCardClick,
  createShuffledCards,
  setCardWidth,
  attachDragAndDrop,
  attachCntrDragAndDrop,
} from '../../WordCard/CardUtils.ts';
import { attachAuto, attachCheck } from '../GameControls/GameControls.ts';

const GameBoard = () => {
  const board = El.div({ className: 'game-board' });
  const resCntr = El.div({ className: 'cards-result' });
  const srcCntr = El.div({ className: 'cards-source' });
  board.append(resCntr, srcCntr);

  const loadCards = (sentence: string) => {
    const tgtCntr = El.div({ className: 'cards-target' });
    resCntr.append(tgtCntr);
    const cards = createShuffledCards(sentence);
    attachCntrDragAndDrop(srcCntr.node, tgtCntr.node, sentence);

    cards.forEach((card) => {
      srcCntr.append(card);
      setCardWidth(card, srcCntr.node, sentence);
      attachCardClick(sentence, card, srcCntr.node, tgtCntr.node);
      attachDragAndDrop(card.node);
    });

    attachCheck(sentence, tgtCntr.node);
    attachAuto(sentence, tgtCntr.node, srcCntr.node);
  };

  return { gameBoard: board, resCntr, loadCards };
};

export default GameBoard;
