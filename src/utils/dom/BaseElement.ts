export type ElementOptions = {
  tag?: keyof HTMLElementTagNameMap;
  className?: string;
  text?: string;
} & Record<string, string | number | boolean>;

export interface UIElement {
  node: HTMLElement;
  destroy(): void;
}

export default class BaseElement<Tag extends keyof HTMLElementTagNameMap> implements UIElement {
  #children: UIElement[] = [];

  #node: HTMLElementTagNameMap[Tag];

  constructor(tag: Tag, { className = '', text = '', ...attrs }: ElementOptions = {}, ...children: UIElement[]) {
    this.#node = document.createElement(tag);
    if (className) this.#node.className = className;
    if (text) this.#node.textContent = text;
    Object.entries(attrs).forEach(([key, value]) => {
      if (typeof value === 'boolean') {
        if (value) this.#node.setAttribute(key, '');
      } else {
        this.#node.setAttribute(key, String(value));
      }
    });

    children.forEach((child) => this.append(child));
  }

  append(...child: UIElement[]): void {
    child.forEach((c) => {
      this.#children.push(c);
      this.#node.append(c.node);
    });
  }

  get node(): HTMLElementTagNameMap[Tag] {
    return this.#node;
  }

  setText(content: string): void {
    this.#node.textContent = content;
  }

  setAttr(name: string, value: string): void {
    this.#node.setAttribute(name, value);
  }

  removeAttr(name: string): void {
    this.#node.removeAttribute(name);
  }

  addClass(className: string): void {
    this.#node.classList.add(className);
  }

  removeClass(className: string): void {
    this.#node.classList.remove(className);
  }

  toggleClass(className: string): void {
    this.#node.classList.toggle(className);
  }

  on<E extends keyof HTMLElementEventMap>(
    type: E,
    listener: (this: HTMLElement, e: Event) => void,
    options: boolean | EventListenerOptions = false,
  ) {
    this.#node.addEventListener(type, listener, options);
  }

  off<E extends keyof HTMLElementEventMap>(
    type: E,
    listener: (this: HTMLElement, e: Event) => void,
    options: boolean | EventListenerOptions = false,
  ) {
    this.#node.removeEventListener(type, listener, options);
  }

  destroyChildren(): void {
    this.#children.forEach((child) => child.destroy());
    this.#children.length = 0;
  }

  destroy(): void {
    this.destroyChildren();
    this.#node.remove();
  }
}
