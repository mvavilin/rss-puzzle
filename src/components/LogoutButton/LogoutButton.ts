import './LogoutButton.css';
import * as El from '../../utils/dom/index.ts';
import navigateTo from '../../utils/dom/navigate.ts';
import { removeUser } from '../../api/auth.ts';
import { RoutePath } from '../../router.ts';

const LogoutButton = () => {
  const button = El.button({ text: 'Logout', className: 'btn btn-logout' });
  button.on('click', () => {
    removeUser();
    navigateTo(RoutePath.LOGIN);
  });
  return button;
};

export default LogoutButton;
