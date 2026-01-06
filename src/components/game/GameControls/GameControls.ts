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
  baseImgUrl,
  type Round,
} from '../../../api/level.ts';
import { animateMove, areAllWordsMoved, updBtns } from '../../WordCard/CardUtils.ts';
import type BaseEl from '../../../utils/dom/BaseElement.ts';
import { updateLvlOptions, updateRndOptions } from '../../LvlRndPanel/LvlRndPanel.ts';
import { addCompletedRnd } from '../../../api/completeRnds.ts';
import { btnRes } from '../../StatsModal/StatsModal.ts';

export const btnCheck = El.button({ className: 'btn btn-check', text: 'Check', disabled: true });
export const btnCont = El.button({ className: 'btn btn-continue', text: 'Continue', disabled: true });
export const btnAuto = El.button({ className: 'btn btn-auto-complete', text: 'Auto-Complete' });

let onCheck: () => void;
let onCont: (() => Promise<void>) | null = null;
let onAuto: (() => void) | null = null;
const gameControls = El.div({ className: 'game-controls' }, btnAuto, btnCheck);

const GameControls = () => gameControls;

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

const showRndBg = (res: BaseEl<'div'>, rnd: Round) => {
  res.destroyChildren();
  const resBg = El.div({ className: 'cards-result-bg' });
  res.append(resBg);
  resBg.node.style.backgroundImage = `url(${baseImgUrl}/${rnd.levelData.cutSrc})`;
  const rndInfo = El.p({
    className: 'round-info',
    text: `${rnd.levelData.name} — ${rnd.levelData.author}, ${rnd.levelData.year}`,
  });
  document.querySelector('.cards-source')?.append(rndInfo.node);
  requestAnimationFrame(() => {
    resBg.addClass('cards-result-bg_active');
    rndInfo.addClass('round-info_active');
  });
};

const nextRndLvL = async (
  res: BaseEl<'div'>,
  rnd: Round,
  updateGameState: () => Promise<void>,
  nextRnd = false,
  nextLvl = false,
) => {
  if (res.node.children.length === rnd.words.length) {
    showRndBg(res, rnd);
    btnCont.node.disabled = false;
    gameControls.append(btnRes);
    return;
  }
  if (btnRes.node.parentElement) {
    btnRes.node.parentElement.removeChild(btnRes.node);
  }
  const rndId = `${getLvlNum()}_${getRndNum()}`;
  addCompletedRnd(rndId);
  setSenNum(1);
  if (nextRnd) {
    setRndNum(getRndNum() + 1);
  } else if (nextLvl) {
    setRndNum(1);
    setLvlNum(getLvlNum() + 1);
  } else {
    setRndNum(1);
    setLvlNum(1);
  }
  res.destroyChildren();
  updateRndOptions();
  updateLvlOptions();
  await updateGameState();
};

export const attachCont = (res: BaseEl<'div'>, updateGameState: () => Promise<void>) => {
  if (onCont) btnCont.off('click', onCont);
  onCont = async () => {
    btnCheck.node.disabled = true;
    btnCont.node.disabled = true;
    try {
      const rnd = getRndCur();
      const lvl = await loadLvlCur();
      const rounds = lvl.roundsCount;
      const maxLvls = 6;
      if (getSenNum() < rnd.words.length) {
        setSenNum(getSenNum() + 1);
        await updateGameState();
        return;
      }
      if (getRndNum() < rounds) {
        nextRndLvL(res, rnd, updateGameState, true);
        return;
      }
      if (getLvlNum() < maxLvls) {
        nextRndLvL(res, rnd, updateGameState, true, true);
        return;
      }
      nextRndLvL(res, rnd, updateGameState);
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

export default GameControls;
