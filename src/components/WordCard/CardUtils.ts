import WordCard from './WordCard.ts';
import type BaseComponent from '../../utils/dom/BaseElement.ts';
import { btnCheck, btnContinue } from '../game/GameControls/GameControls.ts';

export const allMoved = (sen: string, tgt: HTMLDivElement) => tgt.children.length === sen.split(' ').length;

const isSenCorrect = (sen: string, tgt: HTMLDivElement) => {
  const curSen = Array.from(tgt.children)
    .map((word) => word.textContent?.trim() || '')
    .join(' ')
    .trim();
  return curSen === sen;
};

export const animateMove = (item: BaseComponent<'div'>, cntr: HTMLDivElement) => {
  const itemNode = item.node;
  const rectStart = itemNode.getBoundingClientRect();
  cntr.append(itemNode);
  const rectEnd = itemNode.getBoundingClientRect();
  const offsetX = rectStart.left - rectEnd.left;
  const offsetY = rectStart.top - rectEnd.top;
  itemNode.style.transition = 'none';
  itemNode.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  requestAnimationFrame(() => {
    itemNode.style.transition = 'transform 0.3s ease';
    itemNode.style.transform = 'translate(0, 0)';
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
  moveFn: (item: BaseComponent<'div'>, cntr: HTMLDivElement) => void,
) => {
  card.on('click', () => {
    const parent = card.node.parentElement;
    if (parent === src) moveFn(card, tgt);
    else if (parent === tgt) moveFn(card, src);
    const allMovedNow = allMoved(sen, tgt);
    btnCheck.node.disabled = !allMovedNow;
    if (!allMovedNow) {
      [...tgt.children, ...src.children].forEach((c) => {
        c.classList.remove('correct', 'wrong');
      });
      if (btnContinue.node.parentElement) btnContinue.node.parentElement.replaceChild(btnCheck.node, btnContinue.node);
    } else if (isSenCorrect(sen, tgt)) {
      if (btnCheck.node.parentElement) btnCheck.node.parentElement.replaceChild(btnContinue.node, btnCheck.node);
      btnContinue.node.disabled = false;
    } else if (btnContinue.node.parentElement)
      btnContinue.node.parentElement.replaceChild(btnCheck.node, btnContinue.node);
  });
};
