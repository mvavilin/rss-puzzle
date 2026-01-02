import './GamePage.css';
import * as El from '../../utils/dom/index.ts';
import {
  loadCurrentRound,
  getCurrentSentenceText,
  setCurrentSentenceNumber,
  getCurrentSentenceNumber,
  getCurrentRoundNumber,
  setCurrentRoundNumber,
  getCurrentLevelNumber,
  setCurrentLevelNumber,
} from '../../api/levelApi.ts';
import type { Round } from '../../api/levelApi.ts';
import GameHeader from '../../components/game/GameHeader.ts';
import GameBoard from '../../components/game/GameBoard/GameBoard.ts';
import GameFooter from '../../components/game/GameFooter.ts';

const GamePage = () => {
  const page = El.div({ className: 'page game' });

  const { header, setLevelName } = GameHeader();
  const { gameBoard, loadCards } = GameBoard();
  const { footer, btnContinue, setEnabled } = GameFooter();

  page.append(header);
  page.append(gameBoard);
  page.append(footer);

  let currentRound: Round | null = null;
  let roundsCount: number | null = null;
  const levelCount = 6;

  const loadSentence = () => {
    loadCurrentRound()
      .then(({ round, roundsCount: fetchedRoundsCount }) => {
        currentRound = round;
        roundsCount = fetchedRoundsCount;
        setLevelName(round.levelData.name);
        const sentence = getCurrentSentenceText(round);
        loadCards(sentence, setEnabled);
      })
      .catch(() => page.setText('Error loading data'));
  };

  btnContinue.on('click', () => {
    setEnabled(false);
    if (!currentRound || !roundsCount) return;
    const sentenceNumber = getCurrentSentenceNumber();
    if (sentenceNumber < currentRound.words.length) {
      setCurrentSentenceNumber(sentenceNumber + 1);
      loadSentence();
      return;
    }
    const roundNumber = getCurrentRoundNumber();
    if (roundNumber < roundsCount) {
      setCurrentSentenceNumber(1);
      setCurrentRoundNumber(roundNumber + 1);
      loadSentence();
      return;
    }
    const levelNumber = getCurrentLevelNumber();
    if (levelNumber < levelCount) {
      setCurrentSentenceNumber(1);
      setCurrentRoundNumber(1);
      setCurrentLevelNumber(levelNumber + 1);
      loadSentence();
      return;
    }
    page.setText('Round completed! Display background image or next round here.');
  });

  loadSentence();

  return page;
};

export default GamePage;
