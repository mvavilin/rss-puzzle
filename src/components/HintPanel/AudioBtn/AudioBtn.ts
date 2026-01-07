import './AudioBtn.css';
import { getRndCur, getSenNum } from '../../../api/level.ts';
import * as El from '../../../utils/dom/index.ts';

const baseAudioUrl = 'https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/';

const AudioBtn = (senId?: number) => {
  const audioBtn = El.button(
    { className: 'hint-btn hint-audio-btn', title: 'Play the sentence' },
    El.span({ className: 'hint-icon hint-audio-icon' }),
  );

  const playSenAudio = async () => {
    try {
      let audioPath = '';
      if (senId) {
        const word = getRndCur().words.find((w) => w.id === senId);
        audioPath = word!.audioExample;
      } else {
        audioPath = getRndCur().words[getSenNum() - 1]!.audioExample;
      }
      if (!audioPath) return;
      const audio = new Audio(`${baseAudioUrl}${audioPath}`);
      audioBtn.addClass('audio-playback');
      await audio.play();
      audio.addEventListener('ended', () => audioBtn.removeClass('audio-playback'));
    } catch {
      throw new Error('Failed to play audio');
    }
  };

  audioBtn.on('click', playSenAudio);

  return audioBtn;
};

export default AudioBtn;
