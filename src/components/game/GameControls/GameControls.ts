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
} from '../../../api/level.ts';
import { animateMove, areAllWordsMoved, updBtns } from '../../WordCard/CardUtils.ts';
import type BaseEl from '../../../utils/dom/BaseElement.ts';
import { updateLvlOptions, updateRndOptions } from '../../LvlRndPanel/LvlRndPanel.ts';
import { addCompletedRnd } from '../../../api/completeRnds.ts';

export const btnCheck = El.button({ className: 'btn btn-check', text: 'Check', disabled: true });
export const btnCont = El.button({ className: 'btn btn-continue', text: 'Continue', disabled: true });
export const btnAuto = El.button({ className: 'btn btn-auto-complete', text: 'Auto-Complete' });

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
        return;
      }
      const rndNum = getRndNum();
      if (rndNum < rounds) {
        const rndId = `${String(getLvlNum())}_${String(getRndNum())}`;
        addCompletedRnd(rndId);
        res.setText('');
        setSenNum(1);
        setRndNum(rndNum + 1);
        updateRndOptions();
        await updateGame();
        return;
      }
      const lvlNum = getLvlNum();
      if (lvlNum < maxLvls) {
        const rndId = `${String(getLvlNum())}_${String(getRndNum())}`;
        addCompletedRnd(rndId);
        res.setText('');
        setSenNum(1);
        setRndNum(1);
        setLvlNum(lvlNum + 1);
        updateLvlOptions();
        updateRndOptions();
        await updateGame();
        return;
      }
      res.setText('');
      setSenNum(1);
      setRndNum(1);
      setLvlNum(1);
      updateLvlOptions();
      updateRndOptions();
      await updateGame();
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
    updBtns(sen, src, tgt);
  };
  btnAuto.on('click', onAuto);
};

const GameControls = () => El.div({ className: 'game-controls' }, btnAuto, btnCheck);

export default GameControls;
