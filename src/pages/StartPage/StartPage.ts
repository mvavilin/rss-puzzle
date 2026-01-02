import './StartPage.css';
import * as El from '../../utils/dom/index.ts';
import navigateTo from '../../utils/dom/navigate.ts';
import { RoutePath } from '../../router.ts';
import LogoutButton from '../../components/LogoutButton/LogoutButton.ts';
import { getUser } from '../../api/auth.ts';

const StartPage = () => {
  const appName = El.h1({ text: 'English Puzzle', className: 'app-name' });

  const user = getUser();
  const greetingText = user ? `Hello, ${user.firstName} ${user.surname}!` : 'Welcome to English Puzzle!';
  const greeting = El.p({ text: greetingText, className: 'user-greeting' });

  const gameDescription = El.p({
    text: 'Click on words, collect phrases. Words can be drag and drop. Select tooltips in the menu.',
    className: 'game-description',
  });

  const startButton = El.button({ text: 'Start', className: 'btn btn-start' });
  startButton.on('click', () => navigateTo(RoutePath.GAME));
  const logoutButton = LogoutButton();
  const buttonContainer = El.div({ className: 'button-container' }, startButton, logoutButton);

  return El.div({ className: 'page start' }, appName, greeting, gameDescription, buttonContainer);
};

export default StartPage;
