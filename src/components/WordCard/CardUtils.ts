import WordCard from './WordCard.ts';
import type BaseComponent from '../../utils/dom/BaseElement.ts';
import { btnCheck, btnCont } from '../game/GameControls/GameControls.ts';

export const areAllWordsMoved = (sen: string, tgt: HTMLDivElement) => tgt.children.length === sen.split(' ').length;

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

const updBtns = (sen: string, src: HTMLDivElement, tgt: HTMLDivElement) => {
  const allMoved = areAllWordsMoved(sen, tgt);
  const correct = isSenCorrect(sen, tgt);
  const btnCheckParent = btnCheck.node.parentElement;
  const btnContParent = btnCont.node.parentElement;
  btnCheck.node.disabled = !allMoved;
  [...src.children, ...tgt.children].forEach((c) => c.classList.remove('correct', 'wrong'));
  if (allMoved && correct) {
    btnCont.node.disabled = false;
    if (btnCheckParent?.contains(btnCheck.node)) btnCheckParent.replaceChild(btnCont.node, btnCheck.node);
  } else if (btnContParent?.contains(btnCont.node)) btnContParent.replaceChild(btnCheck.node, btnCont.node);
};

export const attachCardClick = (sen: string, card: BaseComponent<'div'>, src: HTMLDivElement, tgt: HTMLDivElement) => {
  card.on('click', () => {
    const parent = card.node.parentElement;
    if (parent === src) animateMove(card.node, tgt);
    else if (parent === tgt) animateMove(card.node, src);
    updBtns(sen, src, tgt);
  });
};

export const attachCntrDragAndDrop = (src: HTMLDivElement, tgt: HTMLDivElement, sen: string) => {
  const containers = [src, tgt];
  containers.forEach((cntr) => {
    cntr.addEventListener('dragover', (e) => {
      e.preventDefault();
      cntr.classList.add('drop-hover');
    });
    cntr.addEventListener('dragleave', () => cntr.classList.remove('drop-hover'));
    cntr.addEventListener('drop', (e) => {
      e.preventDefault();
      cntr.classList.remove('drop-hover');
      const puzzle = document.querySelector('.dragging');
      if (!(puzzle instanceof HTMLDivElement)) return;
      const nextPuzzle = [...cntr.children].find((child) => {
        const rect = child.getBoundingClientRect();
        return e.clientX < rect.left + rect.width / 2;
      });
      if (nextPuzzle) cntr.insertBefore(puzzle, nextPuzzle);
      updBtns(sen, src, tgt);
    });
  });
};

export const attachDragAndDrop = (card: HTMLDivElement) => {
  const puzzle = card;
  puzzle.draggable = true;
  puzzle.addEventListener('dragstart', () => puzzle.classList.add('dragging'));
  puzzle.addEventListener('dragend', () => puzzle.classList.remove('dragging'));
};
