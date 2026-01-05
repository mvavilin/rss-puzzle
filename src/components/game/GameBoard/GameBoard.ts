import './GameBoard.css';
import * as El from '../../../utils/dom/index.ts';
import {
  attachCardClick,
  createCards,
  setCardWidth,
  setCardBg,
  attachCardDnD,
  attachCntrDnD,
} from '../../WordCard/CardUtils.ts';
import { attachAuto, attachCheck } from '../GameControls/GameControls.ts';
import { getRndCur } from '../../../api/levelApi.ts';

const GameBoard = () => {
  const board = El.div({ className: 'game-board' });
  const resCntr = El.div({ className: 'cards-result' });
  const srcCntr = El.div({ className: 'cards-source' });
  board.append(resCntr, srcCntr);

  const loadCards = (sentence: string) => {
    srcCntr.setText('');
    const tgtCntr = El.div({ className: 'cards-target' });
    resCntr.append(tgtCntr);

    attachCntrDnD(srcCntr.node, tgtCntr.node, sentence);
    attachCheck(sentence, tgtCntr.node);
    attachAuto(sentence, tgtCntr.node, srcCntr.node);

    const resCntrWidth = resCntr.node.getBoundingClientRect().width;
    const resCntrHeight = resCntr.node.getBoundingClientRect().height;
    const cards = createCards(sentence);
    let cardsOffset = 0;
    const imgSrc = getRndCur().levelData.cutSrc;
    cards.forEach((card) => {
      setCardWidth(sentence, card, resCntrWidth);
      cardsOffset += setCardBg(card.node, imgSrc, cardsOffset, resCntrWidth, resCntrHeight);
      attachCardClick(sentence, card, srcCntr.node, tgtCntr.node);
      attachCardDnD(card.node);
    });

    cards.sort(() => Math.random() - 0.5).map((card) => srcCntr.append(card));
  };

  return { gameBoard: board, resCntr, loadCards };
};

export default GameBoard;
