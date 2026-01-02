import * as El from '../utils/dom/index.ts';

const NotFound = () => El.div({ className: 'page not-found' }, El.h1({ text: '404 - Page Not Found' }));

export default NotFound;
