import './GamePage.css';
import * as El from '../../utils/dom/index.ts';
import { loadLvlCur, getRndCur, getSenCur } from '../../api/levelApi.ts';
import type { Round } from '../../api/levelApi';
import GameHeader from '../../components/game/GameHeader.ts';
import GameBoard from '../../components/game/GameBoard/GameBoard.ts';
import GameControls, { attachCont } from '../../components/game/GameControls/GameControls.ts';

const GamePage = () => {
  const page = El.div({ className: 'page game' });
  const { header, setTitle } = GameHeader();
  const { gameBoard, resCntr, loadCards } = GameBoard();
  const controls = GameControls();
  page.append(header, gameBoard, controls);

  const updateGameState = async () => {
    try {
      await loadLvlCur();
      const currentRound: Round = getRndCur();
      setTitle(currentRound.levelData.name);
      loadCards(getSenCur());
    } catch {
      page.setText('Error loading data');
    }
  };
  updateGameState();
  attachCont(resCntr, updateGameState);

  return page;
};

export default GamePage;
