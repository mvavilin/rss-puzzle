import BaseComponent from './BaseElement.ts';
import type { ElementOptions, UIElement } from './BaseElement.ts';

const createElement = <Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  options: ElementOptions = {},
  ...children: UIElement[]
): BaseComponent<Tag> => {
  return new BaseComponent(tag, options, ...children);
};

export const div = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('div', options, ...children);
export const span = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('span', options, ...children);
export const p = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('p', options, ...children);
export const h1 = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('h1', options, ...children);
export const h2 = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('h2', options, ...children);
export const h3 = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('h3', options, ...children);

export const form = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('form', options, ...children);
export const input = (options: ElementOptions = {}) => createElement('input', options);
export const button = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('button', options, ...children);
export const label = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('label', options, ...children);
export const select = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('select', options, ...children);
export const option = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('option', options, ...children);
export const radio = (options: ElementOptions = {}) => createElement('input', { type: 'radio', ...options });
export const checkbox = (options: ElementOptions = {}) => createElement('input', { type: 'checkbox', ...options });

export const ul = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('ul', options, ...children);
export const ol = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('ol', options, ...children);
export const li = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('li', options, ...children);

export const a = (options: ElementOptions = {}, ...children: UIElement[]) => createElement('a', options, ...children);
export const img = (options: ElementOptions = {}) => createElement('img', options);

export const section = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('section', options, ...children);
export const nav = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('nav', options, ...children);
export const header = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('header', options, ...children);
export const footer = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('footer', options, ...children);
export const main = (options: ElementOptions = {}, ...children: UIElement[]) =>
  createElement('main', options, ...children);
