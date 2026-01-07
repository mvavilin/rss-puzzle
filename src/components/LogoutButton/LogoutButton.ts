import './LogoutButton.css';
import * as El from '../../utils/dom/index.ts';
import navigateTo from '../../utils/dom/navigate.ts';
import { removeUser } from '../../api/auth.ts';
import { RoutePath } from '../../router.ts';
import { lvlCacheKey, lvlKey, rndKey, senKey } from '../../api/level.ts';
import { knownKey, unknownKey } from '../../api/stats.ts';
import { trHintKey } from '../HintPanel/TglTrBtn/TglTrBtn.ts';
import { audioHintKey } from '../HintPanel/TglAudioBtn/TglAudioBtn.ts';
import { bgHintKey } from '../HintPanel/TglBgBtn/TglBgBtn.ts';
import { completedRndsKey } from '../../api/completeRnds.ts';

const LogoutButton = () => {
  const button = El.button({ text: 'Logout', className: 'btn btn-logout' });
  button.on('click', () => {
    removeUser();
    const keysToRemove = [
      lvlCacheKey,
      trHintKey,
      audioHintKey,
      bgHintKey,
      completedRndsKey,
      knownKey,
      unknownKey,
      lvlKey,
      rndKey,
      senKey,
    ];
    keysToRemove.forEach((key) => localStorage.removeItem(key));
    navigateTo(RoutePath.LOGIN);
  });
  return button;
};

export default LogoutButton;
