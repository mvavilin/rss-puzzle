import './TglTrBtn.css';
import * as El from '../../../utils/dom/index.ts';
import { getRndCur, getSenNum } from '../../../api/levelApi.ts';
import { lblTranslation as lbl } from '../HintPanel.ts';

const trHintKey = 'hintTranslationEnabled';

export const btnToggleTr = El.button(
  { className: 'tgl-btn tgl-tr-btn' },
  El.span({ className: 'tgl-icon tgl-tr-icon' }),
);

const trHintStorage = {
  get enabled() {
    return localStorage.getItem(trHintKey) !== 'false';
  },
  set enabled(value: boolean) {
    localStorage.setItem(trHintKey, String(value));
  },
};

export function updTrHint() {
  if (trHintStorage.enabled) {
    const translation = getRndCur().words[getSenNum() - 1]?.textExampleTranslate || '';
    lbl.setText(translation);
    btnToggleTr.addClass('tgl-btn_active');
  } else {
    lbl.setText('');
    btnToggleTr.removeClass('tgl-btn_active');
  }
}

const tglTrBtn = () => {
  updTrHint();

  btnToggleTr.on('click', () => {
    trHintStorage.enabled = !trHintStorage.enabled;
    updTrHint();
  });

  return btnToggleTr;
};

export default tglTrBtn;
