import './GamePage.css';
import * as El from '../../utils/dom/index.ts';
import { loadLvlCur, getRndCur, getSenCur } from '../../api/levelApi.ts';
import type { Round } from '../../api/levelApi';
import GameHeader from '../../components/game/GameHeader/GameHeader.ts';
import GameBoard from '../../components/game/GameBoard/GameBoard.ts';
import GameControls, { attachCont } from '../../components/game/GameControls/GameControls.ts';
import HintPanel from '../../components/HintPanel/HintPanel.ts';
import { updTrHint } from '../../components/HintPanel/TglTrBtn/TglTrBtn.ts';
import { updAudioHint } from '../../components/HintPanel/TglAudioBtn/TglAudioBtn.ts';
import { updBgBtn } from '../../components/HintPanel/TglBgBtn/TglBgBtn.ts';
import LevelRoundPanel from '../../components/LevelRoundPanel/LevelRoundPanel.ts';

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
  updateGameState();

  attachCont(resCntr, updateGameState);
  const levelRoundPanel = LevelRoundPanel(updateGameState);

  header.append(levelRoundPanel);
  page.append(header, HintPanel(), gameBoard, GameControls());
  return page;
};

export default GamePage;
