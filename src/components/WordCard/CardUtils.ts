import WordCard from './WordCard.ts';
import type BaseComponent from '../../utils/dom/BaseElement.ts';
import { btnCheck, btnCont } from '../game/GameControls/GameControls.ts';
import { hintField, LblTranslation as Lbl } from '../HintPanel/HintPanel.ts';
import { baseImgUrl, getRndCur, getSenNum } from '../../api/levelApi.ts';
import AudioBtn from '../HintPanel/AudioBtn/AudioBtn.ts';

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

export const createCards = (sen: string): BaseComponent<'div'>[] => {
  const words = sen.split(' ');
  return words.map((word, i) => {
    const card = WordCard(word);
    if (i === 0) card.addClass('puzzle-first');
    if (i === words.length - 1) card.addClass('puzzle-last');
    return card;
  });
};

export const setCardBg = (
  card: BaseComponent<'div'>,
  imgFileName: string,
  offset: number,
  bgWidth: number,
  bgHeight: number,
  cardMargin: number = 16,
  cardHeight: number = 50,
) => {
  const cardNode = card.node;
  cardNode.style.backgroundImage = `url(${baseImgUrl}/${imgFileName})`;
  cardNode.style.backgroundSize = `${bgWidth}px ${bgHeight}px `;
  cardNode.style.backgroundPosition = `${-offset}px ${-(cardHeight * (getSenNum() - 1))}px`;
  cardNode.style.backgroundRepeat = 'no-repeat';
  const cardWidth = parseFloat(cardNode.style.width);
  card.addClass('border-none');
  return cardWidth - cardMargin;
};

export const setCardWidth = (sen: string, card: BaseComponent<'div'>, cntrWidth: number, cardMargin: number = 16) => {
  const cardNode = card.node;
  const totalChars = sen.replace(/\s/g, '').length;
  let width = (cntrWidth / totalChars) * cardNode.textContent!.length;
  if (!cardNode.classList.contains('puzzle-first')) width += cardMargin;
  cardNode.style.width = `${width}px`;
};

export const updBtns = (sen: string, src: HTMLDivElement, tgt: HTMLDivElement) => {
  const allMoved = areAllWordsMoved(sen, tgt);
  const correct = isSenCorrect(sen, tgt);
  const btnCheckParent = btnCheck.node.parentElement;
  const btnContParent = btnCont.node.parentElement;
  const audioBtn = hintField.node.querySelector('.hint-audio-btn');
  btnCheck.node.disabled = !allMoved;
  [...src.children, ...tgt.children].forEach((c) => c.classList.remove('correct', 'wrong'));
  if (allMoved && correct) {
    btnCont.node.disabled = false;
    if (btnCheckParent?.contains(btnCheck.node)) btnCheckParent.replaceChild(btnCont.node, btnCheck.node);
    if (!audioBtn) hintField.node.prepend(AudioBtn().node);
    const translation = getRndCur().words[getSenNum() - 1]?.textExampleTranslate || '';
    Lbl.setText(translation);
  } else if (btnContParent?.contains(btnCont.node)) {
    btnContParent.replaceChild(btnCheck.node, btnCont.node);
    if (audioBtn) audioBtn.remove();
    Lbl.setText('');
  }
};

export const attachCardClick = (sen: string, card: BaseComponent<'div'>, src: HTMLDivElement, tgt: HTMLDivElement) => {
  card.on('click', () => {
    const parent = card.node.parentElement;
    if (parent === src) animateMove(card.node, tgt);
    else if (parent === tgt) animateMove(card.node, src);
    updBtns(sen, src, tgt);
  });
};

export const attachCntrDnD = (src: HTMLDivElement, tgt: HTMLDivElement, sen: string) => {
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
      else cntr.appendChild(puzzle);
      updBtns(sen, src, tgt);
    });
  });
};

export const attachCardDnD = (card: HTMLDivElement) => {
  const puzzle = card;
  puzzle.draggable = true;
  puzzle.addEventListener('dragstart', () => puzzle.classList.add('dragging'));
  puzzle.addEventListener('dragend', () => puzzle.classList.remove('dragging'));
};
