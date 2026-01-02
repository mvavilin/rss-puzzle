import './style.css';
import * as El from './utils/dom/index.ts';
import { initRouter } from './router.ts';

const appContainer = El.div({ id: 'app', className: 'app-container' });
document.body.appendChild(appContainer.node);

initRouter();
