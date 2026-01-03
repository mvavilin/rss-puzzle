import WordCard from './WordCard.ts';
import type BaseComponent from '../../utils/dom/BaseElement.ts';
import { btnCheck, btnCont } from '../game/GameControls/GameControls.ts';

export const allMoved = (sen: string, tgt: HTMLDivElement) => tgt.children.length === sen.split(' ').length;

const isSenCorrect = (sen: string, tgt: HTMLDivElement) => {
  const curSen = Array.from(tgt.children)
    .map((word) => word.textContent?.trim() || '')
    .join(' ')
    .trim();
  return curSen === sen;
};

export const animateMove = (item: HTMLDivElement, cntr: HTMLDivElement) => {
  const element = item;
  const rectStart = item.getBoundingClientRect();
  cntr.append(element);
  const rectEnd = item.getBoundingClientRect();
  const offsetX = rectStart.left - rectEnd.left;
  const offsetY = rectStart.top - rectEnd.top;
  element.style.transition = 'none';
  element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  requestAnimationFrame(() => {
    element.style.transition = 'transform 0.5s ease';
    element.style.transform = 'translate(0, 0)';
  });
};

export const createShuffledCards = (sen: string) => {
  const words = sen.split(' ').sort(() => Math.random() - 0.5);
  return words.map((word) => WordCard(word));
};

export const setCardWidth = (card: BaseComponent<'div'>, cntr: HTMLDivElement, sen: string) => {
  const cardNode = card.node;
  const cntrWidth = cntr.getBoundingClientRect().width;
  const totalChars = sen.split(' ').join('').length;
  cardNode.style.width = `${(cntrWidth / totalChars) * cardNode.textContent!.length}px`;
};

export const attachCardClick = (
  sen: string,
  card: BaseComponent<'div'>,
  src: HTMLDivElement,
  tgt: HTMLDivElement,
  moveFn: (item: HTMLDivElement, cntr: HTMLDivElement) => void,
) => {
  card.on('click', () => {
    const parent = card.node.parentElement;
    if (parent === src) moveFn(card.node, tgt);
    else if (parent === tgt) moveFn(card.node, src);
    const allMovedNow = allMoved(sen, tgt);
    btnCheck.node.disabled = !allMovedNow;
    if (!allMovedNow) {
      [...tgt.children, ...src.children].forEach((c) => {
        c.classList.remove('correct', 'wrong');
      });
      if (btnCont.node.parentElement) btnCont.node.parentElement.replaceChild(btnCheck.node, btnCont.node);
    } else if (isSenCorrect(sen, tgt)) {
      if (btnCheck.node.parentElement) btnCheck.node.parentElement.replaceChild(btnCont.node, btnCheck.node);
      btnCont.node.disabled = false;
    } else if (btnCont.node.parentElement) btnCont.node.parentElement.replaceChild(btnCheck.node, btnCont.node);
  });
};
