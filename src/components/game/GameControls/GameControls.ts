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
  getSenId,
} from '../../../api/level.ts';
import { animateMove, areAllWordsMoved, updBtns, lockLastTarget } from '../../WordCard/CardUtils.ts';
import type BaseElement from '../../../utils/dom/BaseElement.ts';
import { updateLvlOptions, updateRndOptions } from '../../LvlRndPanel/LvlRndPanel.ts';
import { addCompletedRnd } from '../../../api/completeRnds.ts';
import StatsModal from '../../StatsModal/StatsModal.ts';
import { addUnknown, knownKey, unknownKey } from '../../../api/stats.ts';

export const btnCheck = El.button({ className: 'btn btn-base btn-check', text: 'Check', disabled: true });
export const btnCont = El.button({ className: 'btn btn-base btn-continue', text: 'Continue', disabled: true });
export const btnAuto = El.button({ className: 'btn btn-base btn-auto-complete', text: 'Auto-Complete' });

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

const showRndBg = (res: BaseElement<'div'>, rnd: Round) => {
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

let modal: {
  open: () => void;
  close: () => void;
  elem: BaseElement<'div'>;
};
const btnRes = El.button({ className: 'btn btn-results', text: 'Results' });
btnRes.node.addEventListener('click', () => {
  modal.open();
});

const nextRndLvL = async (
  res: BaseElement<'div'>,
  rnd: Round,
  updateGameState: () => Promise<void>,
  nextRnd = false,
  nextLvl = false,
) => {
  modal = StatsModal();
  if (res.node.children.length === rnd.words.length) {
    showRndBg(res, rnd);
    btnCont.node.disabled = false;
    gameControls.append(btnRes);
    document.body.append(modal.elem.node);
    return;
  }
  localStorage.removeItem(knownKey);
  localStorage.removeItem(unknownKey);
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
  btnRes.destroy();
  await updateGameState();
};

export const attachCont = (res: BaseElement<'div'>, updateGameState: () => Promise<void>) => {
  if (onCont) btnCont.off('click', onCont);
  onCont = async () => {
    btnCheck.node.disabled = true;
    btnCont.node.disabled = true;
    lockLastTarget(res);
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
        nextRndLvL(res, rnd, updateGameState, false, true);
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
    const senId = getSenId();
    if (senId) addUnknown(senId);
    const words = sen.split(' ');
    words.forEach((w, i) => {
      if (tgt.children[i]?.textContent?.trim() === w) return;
      const card = [...src.children, ...tgt.children].find((c) => c.textContent?.trim() === w);
      if (card instanceof HTMLDivElement) animateMove(card, tgt);
    });
    updBtns(sen, src, tgt, true);
  };
  btnAuto.on('click', onAuto);
};

export default GameControls;
