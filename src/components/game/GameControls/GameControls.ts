import './GameControls.css';
import * as El from '../../../utils/dom/index.ts';
import {
  loadLvlCur,
  getRndCur,
  getSenNum,
  setSenNum,
  getRndNum,
  setRndNum,
  getLvlNum,
  setLvlNum,
} from '../../../api/levelApi.ts';
import { allMoved } from '../../WordCard/CardUtils.ts';

export const btnCheck = El.button({ className: 'btn-check', text: 'Check', disabled: true });
export const btnContinue = El.button({ className: 'btn-continue', text: 'Continue', disabled: true });

export const attachCheckHandler = (sentence: string, tgtCntr: HTMLDivElement) => {
  btnCheck.on('click', () => {
    if (!allMoved(sentence, tgtCntr)) {
      btnCheck.node.disabled = true;
      return;
    }
    const correctWords = sentence.split(' ');
    Array.from(tgtCntr.children).forEach((card, i) => {
      card.classList.remove('correct', 'wrong');
      card.classList.add(card.textContent?.trim() === correctWords[i] ? 'correct' : 'wrong');
    });
  });
};
export const attachContinueHandler = (updateGameState: () => Promise<void>) => {
  btnContinue.on('click', async () => {
    btnContinue.node.disabled = true;
    try {
      const rnd = getRndCur();
      const lvl = await loadLvlCur();
      const rounds = lvl.roundsCount;
      const levels = 6;
      const senNum = getSenNum();
      if (senNum < rnd.words.length) {
        setSenNum(senNum + 1);
        await updateGameState();
        return;
      }
      const rndNum = getRndNum();
      if (rndNum < rounds) {
        setSenNum(1);
        setRndNum(rndNum + 1);
        await updateGameState();
        return;
      }
      const lvlNum = getLvlNum();
      if (lvlNum < levels) {
        setSenNum(1);
        setRndNum(1);
        setLvlNum(lvlNum + 1);
        await updateGameState();
        return;
      }
      document.querySelector('.game')!.textContent = 'Round completed! Display background image or next round here.';
    } catch {
      document.querySelector('.game')!.textContent = 'Error loading data';
    }
  });
};

const GameControls = () => El.div({ className: 'game-controls' }, btnContinue, btnCheck);

export default GameControls;
