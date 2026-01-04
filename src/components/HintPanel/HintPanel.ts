import './HintPanel.css';
import * as El from '../../utils/dom/index.ts';
import tglTrBtn from './TglTrBtn/TglTrBtn.ts';

export const lblTranslation = El.span({ className: 'lbl-tr' });

const HintPanel = () => {
  const panel = El.div({ className: 'hint-panel' });
  const hintPanelBtns = El.div({ className: 'hint-panel-btns' });
  const hintField = El.div({ className: 'hint-field' });
  panel.append(hintPanelBtns, hintField);

  hintField.append(lblTranslation);
  hintPanelBtns.append(tglTrBtn());

  return panel;
};

export default HintPanel;
