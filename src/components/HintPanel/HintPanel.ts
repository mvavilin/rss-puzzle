import './HintPanel.css';
import * as El from '../../utils/dom/index.ts';
import TglTrBtn from './TglTrBtn/TglTrBtn.ts';
import AudioBtn from './AudioBtn/AudioBtn.ts';
import TglAudioBtn from './TglAudioBtn/TglAudioBtn.ts';
import TglBgBtn from './TglBgBtn/TglBgBtn.ts';

export const LblTranslation = El.span({ className: 'lbl-tr' });
export const hintField = El.div({ className: 'hint-field' });

const HintPanel = () => {
  const panel = El.div({ className: 'hint-panel' });
  const hintPanelBtns = El.div({ className: 'hint-panel-btns' });

  panel.append(hintPanelBtns, hintField);
  hintField.append(AudioBtn(), LblTranslation);
  hintPanelBtns.append(TglTrBtn(), TglAudioBtn(), TglBgBtn());

  return panel;
};

export default HintPanel;
