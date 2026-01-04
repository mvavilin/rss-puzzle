import './HintPanel.css';
import * as El from '../../utils/dom/index.ts';
import { getRndCur, getSenNum } from '../../api/levelApi.ts';

const HintPanel = () => {
  const panel = El.div({ className: 'hint-panel' });
  const hintPanelBtns = El.div({ className: 'hint-panel-buttons' });
  const hintField = El.div({ className: 'hint-field' });
  panel.append(hintPanelBtns, hintField);
  const lblTranslation = El.span({ className: 'lbl-translation' });
  hintField.append(lblTranslation);

  const translation = getRndCur().words[getSenNum() - 1]?.textExampleTranslate || '';
  hintField.setText(translation);

  return panel;
};

export default HintPanel;
