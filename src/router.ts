import LoginPage from './pages/LoginPage/LoginPage.ts';
import StartPage from './pages/StartPage/StartPage.ts';
import LevelPage from './pages/LevelPage.ts';
import GamePage from './pages/GamePage/GamePage.ts';
import StatsPage from './pages/StatsPage.ts';
import RoundComplete from './pages/RoundComplete.ts';
import NotFound from './pages/NotFound.ts';
import BaseElement from './utils/dom/BaseElement.ts';
import { isLoggedIn } from './api/auth.ts';

export enum RoutePath {
  LOGIN = '#/login',
  START = '#/start',
  LEVELS = '#/levels',
  GAME = '#/game',
  STATISTICS = '#/statistics',
  ROUND_COMPLETE = '#/round-complete',
}

type Route = {
  path: RoutePath;
  component: () => BaseElement<keyof HTMLElementTagNameMap>;
  protected?: boolean;
};

export const routes: Route[] = [
  { path: RoutePath.LOGIN, component: () => LoginPage() },
  { path: RoutePath.START, component: () => StartPage(), protected: true },
  { path: RoutePath.LEVELS, component: () => LevelPage(), protected: true },
  { path: RoutePath.GAME, component: () => GamePage(), protected: true },
  { path: RoutePath.STATISTICS, component: () => StatsPage(), protected: true },
  { path: RoutePath.ROUND_COMPLETE, component: () => RoundComplete(), protected: true },
];

export const router = (): void => {
  const appContainer = document.querySelector('#app');
  if (!appContainer) return;

  appContainer.innerHTML = '';

  const hash = window.location.hash || RoutePath.LOGIN;
  const loggedIn = isLoggedIn();

  if (loggedIn && hash === RoutePath.LOGIN) {
    window.location.hash = RoutePath.START;
    return;
  }

  const route = routes.find((r) => r.path === hash) || { path: hash as RoutePath, component: NotFound };

  if (route.protected && !loggedIn) {
    window.location.hash = RoutePath.LOGIN;
    return;
  }

  const component = route.component();
  appContainer.appendChild(component.node);
};

export const initRouter = (): void => {
  window.addEventListener('hashchange', router);
  window.addEventListener('load', router);
};
