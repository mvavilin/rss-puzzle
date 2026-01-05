import './TglBgBtn.css';
import * as El from '../../../utils/dom/index.ts';
import { updCardBg } from '../../WordCard/CardUtils.ts';

export const bgHintKey = 'hintBgEnabled';

export const bgHintStorage = {
  get enabled() {
    return localStorage.getItem(bgHintKey) !== 'false';
  },
  set enabled(value: boolean) {
    localStorage.setItem(bgHintKey, String(value));
  },
};

export const tglBgBtn = El.button(
  { className: 'hint-btn hint-bg-btn', title: 'Background image hint' },
  El.span({ className: 'hint-icon hint-bg-icon' }),
);

export const updBgBtn = () => tglBgBtn.node.classList.toggle('hint-btn_active', bgHintStorage.enabled);

const TglBgBtn = () => {
  tglBgBtn.on('click', () => {
    bgHintStorage.enabled = !bgHintStorage.enabled;
    updBgBtn();
    updCardBg();
  });

  return tglBgBtn;
};

export default TglBgBtn;
