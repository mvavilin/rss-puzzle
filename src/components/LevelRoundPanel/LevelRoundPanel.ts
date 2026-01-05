import './LevelRoundPanel.css';
import * as El from '../../utils/dom/elements.ts';
import { getLvlNum, getRndNum, setLvlNum, setRndNum, loadLvlCur, getLvlCache, setSenNum } from '../../api/levelApi.ts';

const lvlSelect = El.select(
  { className: 'select level-select' },
  ...Array.from({ length: 6 }, (_, i) =>
    El.option({ className: 'option', value: String(i + 1), selected: getLvlNum() === i + 1, text: `Level ${i + 1}` }),
  ),
);

const rndSelect = El.select(
  { className: 'select round-select' },
  ...Array.from({ length: getLvlCache()?.rounds.length || 1 }, (_, i) =>
    El.option({ className: 'option', value: String(i + 1), selected: getRndNum() === i + 1, text: `Round ${i + 1}` }),
  ),
);

export const updateLvlOptions = () => {
  const roundsCount = getLvlCache()?.rounds.length || 1;
  lvlSelect.setText('');
  for (let i = 0; i < roundsCount; i += 1) {
    const opt = El.option({
      className: 'option',
      value: String(i + 1),
      selected: getLvlNum() === i + 1,
      text: `Level ${i + 1}`,
    });
    lvlSelect.append(opt);
  }
};

export const updateRndOptions = () => {
  const roundsCount = getLvlCache()?.rounds.length || 1;
  rndSelect.setText('');
  for (let i = 0; i < roundsCount; i += 1) {
    const opt = El.option({
      className: 'option',
      value: String(i + 1),
      selected: getRndNum() === i + 1,
      text: `Round ${i + 1}`,
    });
    rndSelect.append(opt);
  }
};

const LevelRoundPanel = (updateGameState: () => void) => {
  const levelRoundPanel = El.div({ className: 'level-round-panel' });

  lvlSelect.on('change', async () => {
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
    const resCntr = document.querySelector('.cards-result');
    if (resCntr) resCntr.textContent = '';

    setRndNum(Number(rndSelect.node.value));
    updateGameState();
  });

  levelRoundPanel.append(lvlSelect, rndSelect);
  return levelRoundPanel;
};

export default LevelRoundPanel;
