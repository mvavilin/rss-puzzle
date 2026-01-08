import './LvlRndPanel.css';
import * as El from '../../utils/dom/elements.ts';
import { getLvlNum, getRndNum, setLvlNum, setRndNum, loadLvlCur, getLvlCache, setSenNum } from '../../api/level.ts';
import { isRndCompleted } from '../../api/completeRnds.ts';
import { knownKey, unknownKey } from '../../api/stats.ts';

const createLvlOptions = () => {
  const lvlCount = 6;
  return Array.from({ length: lvlCount }, (_, i) => {
    const lvl = i + 1;
    const opt = El.option({
      className: 'option',
      value: String(lvl),
      selected: getLvlNum() === lvl,
      text: `Level ${lvl}`,
    });
    return opt;
  });
};
const createRndOptions = () => {
  const rndCount = 25;
  const roundsCount = getLvlCache()?.rounds.length || rndCount;
  return Array.from({ length: roundsCount }, (_, i) => {
    const opt = El.option({
      className: 'option',
      value: `${getLvlNum()}_${String(i + 1)}`,
      selected: getRndNum() === i + 1,
      text: `Round ${i + 1}`,
    });
    if (isRndCompleted(opt.node.value)) opt.addClass('option-completed');
    return opt;
  });
};

const lvlSelect = El.select({ className: 'select level-select', id: 'lvlSelect' }, ...createLvlOptions());
const rndSelect = El.select({ className: 'select round-select', id: 'rndSelect' }, ...createRndOptions());

export const updateLvlOptions = () => {
  lvlSelect.setText('');
  lvlSelect.append(...createLvlOptions());
};
export const updateRndOptions = () => {
  rndSelect.setText('');
  rndSelect.append(...createRndOptions());
};

const LvlRndPanel = (updateGameState: () => void) => {
  const levelRndPanel = El.div({ className: 'level-round-panel' });

  lvlSelect.on('change', async () => {
    localStorage.removeItem(knownKey);
    localStorage.removeItem(unknownKey);
    const resCntr = document.querySelector('.cards-result');
    if (resCntr) resCntr.textContent = '';
    const lvl = Number(lvlSelect.node.value);
    setLvlNum(lvl);
    setRndNum(1);
    setSenNum(1);
    await loadLvlCur();
    updateRndOptions();
    updateGameState();
  });
  rndSelect.on('change', () => {
    localStorage.removeItem(knownKey);
    localStorage.removeItem(unknownKey);
    const resCntr = document.querySelector('.cards-result');
    if (resCntr) resCntr.textContent = '';
    const rndId = Number(rndSelect.node.value.split('_').pop());
    setRndNum(rndId);
    setSenNum(1);
    updateGameState();
  });

  levelRndPanel.append(lvlSelect, rndSelect);
  return levelRndPanel;
};

export default LvlRndPanel;
