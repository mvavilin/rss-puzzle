import * as El from './index.ts';

export interface InputRules {
  minLength: number;
  label: string;
  pattern: RegExp;
}

export const isInputValid = (input: HTMLInputElement, rules: InputRules) => {
  const value = input.value.trim();
  if (!value) return false;
  if (!rules.pattern.test(value)) return false;
  if (value.charAt(0) !== value.charAt(0).toUpperCase()) return false;
  if (value.length < rules.minLength) return false;
  return true;
};

export const updateInputUI = (input: HTMLInputElement, rules: InputRules) => {
  const value = input.value.trim();
  input.classList.remove('error');

  let error = input.nextElementSibling;
  if (!(error instanceof HTMLParagraphElement && error.classList.contains('error-message'))) {
    error = El.p({ className: 'error-message' }).node;
  }

  let message = '';
  if (!value) message = `${rules.label} is required`;
  else if (!rules.pattern.test(value)) message = 'Only English letters and "-" are allowed';
  else if (value.charAt(0) !== value.charAt(0).toUpperCase()) message = 'First letter must be uppercase';
  else if (value.length < rules.minLength) message = `Minimum length is ${rules.minLength} characters`;

  if (message) {
    input.classList.add('error');
    error.textContent = message;
    input.parentNode?.insertBefore(error, input.nextSibling);
  } else if (error.parentNode) error.remove();
};
