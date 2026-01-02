import './LoginForm.css';
import * as El from '../../utils/dom/index.ts';
import Field from '../Field/Field.ts';
import { isInputValid, updateInputUI, type InputRules } from '../../utils/dom/validateInput.ts';
import { type User } from '../../api/auth.ts';

interface LoginFormProps {
  onSubmit?: (values: User) => void;
}

const inputRules: { firstName: InputRules; surname: InputRules } = {
  firstName: { minLength: 3, label: 'First Name', pattern: /^[A-Za-z-]+$/ },
  surname: { minLength: 4, label: 'Surname', pattern: /^[A-Za-z-]+$/ },
};

const attachChangeListeners = (
  inputs: { input: HTMLInputElement; rules: InputRules }[],
  submitButton: HTMLButtonElement,
) => {
  const buttonState = submitButton;
  const updateSubmitButton = () => {
    const allValid = inputs.every(({ input, rules }) => isInputValid(input, rules));
    buttonState.disabled = !allValid;
  };
  inputs.forEach(({ input, rules }) => {
    input.addEventListener('change', () => {
      updateInputUI(input, rules);
      updateSubmitButton();
    });
  });
  return updateSubmitButton;
};

const LoginForm = ({ onSubmit }: LoginFormProps = {}) => {
  const firstNameField = Field({ label: inputRules.firstName.label, id: 'firstName' });
  const surnameField = Field({ label: inputRules.surname.label, id: 'surname' });
  const submitButton = El.button({ type: 'submit', text: 'Login', className: 'btn submit-btn' });
  submitButton.node.disabled = true;
  const form = El.form({ className: 'login-form', id: 'loginForm' }, firstNameField, surnameField, submitButton);

  const formInputs: { input: HTMLInputElement; rules: InputRules }[] = [];
  const firstNameInput = firstNameField.node.querySelector('input');
  const surnameInput = surnameField.node.querySelector('input');
  if (firstNameInput instanceof HTMLInputElement && surnameInput instanceof HTMLInputElement) {
    formInputs.push(
      { input: firstNameInput, rules: inputRules.firstName },
      { input: surnameInput, rules: inputRules.surname },
    );
  } else {
    throw new Error('Inputs not found in fields');
  }

  const updateSubmitButton = attachChangeListeners(formInputs, submitButton.node);

  form.on('submit', (e) => {
    e.preventDefault();
    formInputs.forEach(({ input, rules }) => updateInputUI(input, rules));
    updateSubmitButton();
    if (!submitButton.node.disabled) {
      const values: User = {
        firstName: firstNameInput.value,
        surname: surnameInput.value,
      };
      if (onSubmit) onSubmit(values);
      submitButton.node.disabled = true;
    }
  });

  return form;
};

export default LoginForm;
