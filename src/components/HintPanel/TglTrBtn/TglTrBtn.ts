import './TglTrBtn.css';
import * as El from '../../../utils/dom/index.ts';
import { getRndCur, getSenNum } from '../../../api/levelApi.ts';
import { LblTranslation as Lbl } from '../HintPanel.ts';

const trHintKey = 'hintTranslationEnabled';

const trHintStorage = {
  get enabled() {
    return localStorage.getItem(trHintKey) !== 'false';
  },
  set enabled(value: boolean) {
    localStorage.setItem(trHintKey, String(value));
  },
};

export const tglTrBtn = El.button(
  { className: 'hint-btn hint-tr-btn', title: 'Translation switch sentence' },
  El.span({ className: 'hint-icon hint-tr-icon' }),
);

export function updTrHint() {
  if (trHintStorage.enabled) {
    const translation = getRndCur().words[getSenNum() - 1]?.textExampleTranslate || '';
    Lbl.setText(translation);
    tglTrBtn.addClass('hint-btn_active');
  } else {
    Lbl.setText('');
    tglTrBtn.removeClass('hint-btn_active');
  }
}

const TglTrBtn = () => {
  updTrHint();

  tglTrBtn.on('click', () => {
    trHintStorage.enabled = !trHintStorage.enabled;
    updTrHint();
  });

  return tglTrBtn;
};

export default TglTrBtn;
