import './HintPanel.css';
import * as El from '../../utils/dom/index.ts';
import tglTrBtn from './TglTrBtn/TglTrBtn.ts';
import AudioBtn from './AudioBtn/AudioBtn.ts';

export const LblTranslation = El.span({ className: 'lbl-tr' });

const HintPanel = () => {
  const panel = El.div({ className: 'hint-panel' });
  const hintPanelBtns = El.div({ className: 'hint-panel-btns' });
  const hintField = El.div({ className: 'hint-field' });

  panel.append(hintPanelBtns, hintField);
  hintField.append(AudioBtn(), LblTranslation);
  hintPanelBtns.append(tglTrBtn());

  return panel;
};

export default HintPanel;
