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
    const tgtCntr = El.div({ className: 'cards-target' });
    resCntr.append(tgtCntr);

    attachCntrDnD(srcCntr.node, tgtCntr.node, sentence);
    attachCheck(sentence, tgtCntr.node);
    attachAuto(sentence, tgtCntr.node, srcCntr.node);

    const srcCntrWidth = resCntr.node.getBoundingClientRect().width;
    const srcCntrHeight = resCntr.node.getBoundingClientRect().height;
    const cards = createCards(sentence);
    let cardsOffset = 0;
    const imgFileName = getRndCur().levelData.cutSrc;
    cards.forEach((card) => {
      setCardWidth(sentence, card, srcCntrWidth);

      cardsOffset += setCardBg(card, imgFileName, cardsOffset, srcCntrWidth, srcCntrHeight);

      attachCardClick(sentence, card, srcCntr.node, tgtCntr.node);
      attachCardDnD(card.node);
    });

    cards.sort(() => Math.random() - 0.5).map((card) => srcCntr.append(card));
  };

  return { gameBoard: board, resCntr, loadCards };
};

export default GameBoard;
