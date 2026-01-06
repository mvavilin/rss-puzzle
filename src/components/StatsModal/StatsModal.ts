import './StatsModal.css';
import * as El from '../../utils/dom/index.ts';

const StatsModal = () => {
  const statModal = El.div({ className: 'stats-modal' }, El.h1({ text: '' }));
  document.querySelector('.page')?.after(statModal.node);
  return statModal;
};

export const btnRes = El.button({ className: 'btn btn-results', text: 'Results' });
let onOpen: () => void;
export const attachCheck = () => {
  if (onOpen) btnRes.off('click', onOpen);
  onOpen = () => StatsModal().node.classList.toggle('stats-modal_open');
  btnRes.on('click', onOpen);
};

export default StatsModal;
