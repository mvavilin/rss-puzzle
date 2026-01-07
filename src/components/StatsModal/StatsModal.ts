import './StatsModal.css';
import * as El from '../../utils/dom/index.ts';
import { btnCont } from '../game/GameControls/GameControls.ts';
import { getKnown, getUnknown } from '../../api/stats.ts';
import { getSenById, getRndCur, baseImgUrl } from '../../api/level.ts';
import AudioBtn from '../HintPanel/AudioBtn/AudioBtn.ts';

const StatsModal = () => {
  const btnModalCont = El.button({ className: 'btn btn-modal-continue btn-base ', text: 'Continue' });
  const renderAudioSens = (ids: number[]) =>
    El.div(
      { className: 'stats-sens' },
      ...ids.map((id) => {
        const sen = getSenById(id);
        const senEl = El.div({ className: 'stats-sen' }, AudioBtn(id), El.p({ text: sen }));
        return senEl;
      }),
    );
  const knownIds = getKnown();
  const unknownIds = getUnknown();
  const knownList = El.div({ className: 'stats-known' }, El.h2({ text: 'I know' }), renderAudioSens(knownIds));
  const unknownList = El.div(
    { className: 'stats-unknown' },
    El.h2({ text: "I don't know" }),
    renderAudioSens(unknownIds),
  );

  const rnd = getRndCur();
  const artworkMini = El.div(
    { className: 'stats-artwork' },
    El.img({ src: `${baseImgUrl}/${rnd.levelData.imageSrc}`, alt: rnd.levelData.name, className: 'artwork-mini' }),
    El.p({ text: `${rnd.levelData.name} — ${rnd.levelData.author}, ${rnd.levelData.year}`, className: 'artwork-info' }),
  );

  const statsModalCntr = El.div(
    { className: 'stats-modal-cntr' },
    El.h1({ text: 'Statistics' }),
    artworkMini,
    btnModalCont,
    knownList,
    unknownList,
  );
  const statsModal = El.div({ className: 'stats-modal' }, statsModalCntr);
  const open = () => {
    statsModal.addClass('stats-modal_open');
  };
  const close = () => {
    statsModal.removeClass('stats-modal_open');
  };
  const destroy = () => statsModal.destroy();
  btnModalCont.node.addEventListener('click', () => {
    btnCont.node.click();
    close();
    destroy();
  });
  document.querySelector('.page')?.after(statsModal.node);
  return { open, close, elem: statsModal };
};

export default StatsModal;
