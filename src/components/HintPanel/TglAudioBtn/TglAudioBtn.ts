import './TglAudioBtn.css';
import * as El from '../../../utils/dom/index.ts';
import AudioBtn from '../AudioBtn/AudioBtn.ts';
import { hintField } from '../HintPanel.ts';

export const audioHintKey = 'hintAudioEnabled';

export const audioHintStorage = {
  get enabled() {
    return localStorage.getItem(audioHintKey) !== 'false';
  },
  set enabled(value: boolean) {
    localStorage.setItem(audioHintKey, String(value));
  },
};

export const tglAudioBtn = El.button(
  { className: 'hint-btn hint-tgl-audio-btn', title: 'Show pronunciation hint' },
  El.span({ className: 'hint-icon hint-tgl-audio-icon' }),
);

export function updAudioHint() {
  const existingBtn = hintField.node.querySelectorAll('.hint-audio-btn');
  if (existingBtn) existingBtn.forEach((btn) => btn.remove());
  if (audioHintStorage.enabled) {
    hintField.node.prepend(AudioBtn().node);
    tglAudioBtn.addClass('hint-btn_active');
  } else tglAudioBtn.removeClass('hint-btn_active');
}

const TglAudioBtn = () => {
  tglAudioBtn.on('click', () => {
    audioHintStorage.enabled = !audioHintStorage.enabled;
    updAudioHint();
  });
  return tglAudioBtn;
};

export default TglAudioBtn;
