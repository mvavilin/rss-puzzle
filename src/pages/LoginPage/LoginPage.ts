import './LoginPage.css';
import * as El from '../../utils/dom/index.ts';
import LoginForm from '../../components/LoginForm/LoginForm.ts';
import { setUser } from '../../api/auth.ts';
import navigateTo from '../../utils/dom/navigate.ts';
import { RoutePath } from '../../router.ts';

const LoginPage = () => {
  return El.div(
    { className: 'page login' },
    El.h1({ text: 'Login Page' }),
    LoginForm({
      onSubmit: (values) => {
        setUser(values);
        navigateTo(RoutePath.START);
      },
    }),
  );
};

export default LoginPage;
