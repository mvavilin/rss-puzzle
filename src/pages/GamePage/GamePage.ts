import './GamePage.css';
import * as El from '../../utils/dom/index.ts';
import { loadLvlCur, getRndCur, getSenCur } from '../../api/level.ts';
import { type Round } from '../../api/level.ts';
import GameHeader from '../../components/game/GameHeader/GameHeader.ts';
import GameBoard from '../../components/game/GameBoard/GameBoard.ts';
import GameControls, { attachCont } from '../../components/game/GameControls/GameControls.ts';
import HintPanel from '../../components/HintPanel/HintPanel.ts';
import { updTrHint } from '../../components/HintPanel/TglTrBtn/TglTrBtn.ts';
import { updAudioHint } from '../../components/HintPanel/TglAudioBtn/TglAudioBtn.ts';
import { updBgBtn } from '../../components/HintPanel/TglBgBtn/TglBgBtn.ts';
import LvlRndPanel, { updateLvlOptions, updateRndOptions } from '../../components/LvlRndPanel/LvlRndPanel.ts';
import { resumeProgress } from '../../api/completeRnds.ts';
import LogoutButton from '../../components/LogoutButton/LogoutButton.ts';

const GamePage = () => {
  const page = El.div({ className: 'page game' });
  const { header, setTitle } = GameHeader();
  const { gameBoard, resCntr, loadCards } = GameBoard();
  const updateGameState = async () => {
    try {
      await loadLvlCur();
      const currentRound: Round = getRndCur();
      setTitle(currentRound.levelData.name);
      loadCards(getSenCur());
      updAudioHint();
      updTrHint();
      updBgBtn();
    } catch {
      page.setText('Error loading data');
    }
  };
  (async () => {
    await resumeProgress();
    updateLvlOptions();
    updateRndOptions();
  })();
  updateGameState();
  attachCont(resCntr, updateGameState);
  const levelRoundPanel = LvlRndPanel(updateGameState);
  header.append(levelRoundPanel);
  page.append(LogoutButton(), header, HintPanel(), gameBoard, GameControls());
  return page;
};

export default GamePage;
