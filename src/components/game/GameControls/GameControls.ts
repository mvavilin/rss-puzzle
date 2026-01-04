import './GameControls.css';
import * as DOM from '../../../utils/dom/index.ts';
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
import { animateMove, areAllWordsMoved } from '../../WordCard/CardUtils.ts';
import type BaseEl from '../../../utils/dom/BaseElement.ts';
import { updTrHint } from '../../HintPanel/TglTrBtn/TglTrBtn.ts';

export const btnCheck = DOM.button({ className: 'btn-check', text: 'Check', disabled: true });
export const btnCont = DOM.button({ className: 'btn-continue', text: 'Continue', disabled: true });
export const btnAuto = DOM.button({ className: 'btn-auto-complete', text: 'Auto-Complete' });

let onCheck: () => void;
let onCont: (() => Promise<void>) | null = null;
let onAuto: (() => void) | null = null;

export const attachCheck = (sen: string, tgt: HTMLDivElement) => {
  if (onCheck) btnCheck.off('click', onCheck);
  onCheck = () => {
    if (!areAllWordsMoved(sen, tgt)) {
      btnCheck.node.disabled = true;
      return;
    }
    const words = sen.split(' ');
    Array.from(tgt.children).forEach((c, i) => {
      c.classList.remove('correct', 'wrong');
      c.classList.add(c.textContent?.trim() === words[i] ? 'correct' : 'wrong');
    });
  };
  btnCheck.on('click', onCheck);
};

export const attachCont = (res: BaseEl<'div'>, updateGame: () => Promise<void>) => {
  if (onCont) btnCont.off('click', onCont);
  onCont = async () => {
    btnCheck.node.disabled = true;
    btnCont.node.disabled = true;
    try {
      const rnd = getRndCur();
      const lvl = await loadLvlCur();
      const rounds = lvl.roundsCount;
      const maxLvls = 6;
      const senNum = getSenNum();
      if (senNum < rnd.words.length) {
        setSenNum(senNum + 1);
        await updateGame();
        updTrHint();
        return;
      }
      const rndNum = getRndNum();
      if (rndNum < rounds) {
        res.setText('');
        setSenNum(1);
        setRndNum(rndNum + 1);
        await updateGame();
        updTrHint();
        return;
      }
      const lvlNum = getLvlNum();
      if (lvlNum < maxLvls) {
        setSenNum(1);
        setRndNum(1);
        setLvlNum(lvlNum + 1);
        await updateGame();
        updTrHint();
        return;
      }
      document.querySelector('.game')!.textContent = 'Round completed! Display background image or next round here.';
    } catch {
      document.querySelector('.game')!.textContent = 'Error loading data';
    }
  };
  btnCont.on('click', onCont);
};

export const attachAuto = (sen: string, tgt: HTMLDivElement, src: HTMLDivElement) => {
  if (onAuto) btnAuto.off('click', onAuto);
  onAuto = () => {
    const words = sen.split(' ');
    words.forEach((w, i) => {
      if (tgt.children[i]?.textContent?.trim() === w) return;
      const card = [...src.children, ...tgt.children].find((c) => c.textContent?.trim() === w);
      if (card instanceof HTMLDivElement) animateMove(card, tgt);
    });
    [...tgt.children].forEach((c) => c.classList.remove('correct', 'wrong'));
    btnCont.node.disabled = false;
    if (!btnCont.node.parentElement) {
      btnCheck.node.parentElement?.replaceChild(btnCont.node, btnCheck.node);
      btnCont.node.disabled = false;
    }
  };
  btnAuto.on('click', onAuto);
};

const GameControls = () => DOM.div({ className: 'game-controls' }, btnAuto, btnCheck);
export default GameControls;
