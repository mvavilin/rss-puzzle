import WordCard from './WordCard.ts';
import type BaseElement from '../../utils/dom/BaseElement.ts';
import { btnCheck, btnCont } from '../game/GameControls/GameControls.ts';
import { hintField, LblTranslation as Lbl } from '../HintPanel/HintPanel.ts';
import { baseImgUrl, getRndCur, getSenNum, getSenCur, getSenId } from '../../api/level.ts';
import AudioBtn from '../HintPanel/AudioBtn/AudioBtn.ts';
import { bgHintStorage } from '../HintPanel/TglBgBtn/TglBgBtn.ts';
import { addKnown } from '../../api/stats.ts';
import { trHintStorage } from '../HintPanel/TglTrBtn/TglTrBtn.ts';
import { audioHintStorage } from '../HintPanel/TglAudioBtn/TglAudioBtn.ts';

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

export const createCards = (sen: string): BaseElement<'div'>[] => {
  const words = sen.split(' ');
  return words.map((word, i) => {
    const card = WordCard(word);
    if (i === 0) card.addClass('puzzle-first');
    if (i === words.length - 1) card.addClass('puzzle-last');
    return card;
  });
};

export const setCardBg = (
  card: HTMLDivElement,
  imgSrc: string,
  offset: number,
  bgWidth: number,
  bgHeight: number,
  isOneTimeUpd: boolean = false,
  cardMargin: number = 12,
  cardHeight: number = 40,
) => {
  const cardNode = card;
  if (bgHintStorage.enabled || isOneTimeUpd) cardNode.style.backgroundImage = `url(${baseImgUrl}/${imgSrc})`;
  cardNode.style.backgroundSize = `${bgWidth}px ${bgHeight}px `;
  cardNode.style.backgroundPosition = `${-offset}px ${-(cardHeight * (getSenNum() - 1))}px`;
  cardNode.style.backgroundRepeat = 'no-repeat';
  const cardWidth = parseFloat(cardNode.style.width);
  card.classList.add('border-none');
  return cardWidth - cardMargin;
};

export const removeCardBg = (card: HTMLDivElement) => {
  const cardNode = card;
  cardNode.style.backgroundImage = '';
  cardNode.style.backgroundSize = '';
  cardNode.style.backgroundPosition = '';
  cardNode.style.backgroundRepeat = '';
  cardNode.classList.remove('border-none');
};

export const updCardBg = (isOneTimeUpd: boolean = false) => {
  const imgSrc = getRndCur().levelData.cutSrc;
  const words = getSenCur().split(' ');
  const src = document.querySelector('.cards-source');
  const resCntr = document.querySelector('.cards-result');
  if (!src || !resCntr) return;

  const tgts = document.querySelectorAll('.cards-target');
  const tgt = tgts[tgts.length - 1];
  const cards = [
    ...(src?.children ? [...src.children].filter((c) => c instanceof HTMLDivElement) : []),
    ...(tgt?.children ? [...tgt.children].filter((c) => c instanceof HTMLDivElement) : []),
  ];
  if (!cards) return;

  let cardsOffset = 0;
  const resCntrWidth = resCntr.getBoundingClientRect().width;
  const resCntrHeight = resCntr.getBoundingClientRect().height;
  words.forEach((word) => {
    const card = cards.find((c) => c.textContent?.trim() === word);
    const cardIndex = cards.findIndex((c) => c.textContent?.trim() === word);
    if (card instanceof HTMLDivElement) {
      if (bgHintStorage.enabled || isOneTimeUpd) {
        cardsOffset += setCardBg(card, imgSrc, cardsOffset, resCntrWidth, resCntrHeight, isOneTimeUpd);
      } else {
        removeCardBg(card);
      }
    }
    cards.splice(cardIndex, 1);
  });
};

export const setCardWidth = (sen: string, card: BaseElement<'div'>, cntrWidth: number, cardMargin: number = 12) => {
  const cardNode = card.node;
  const totalChars = sen.replace(/\s/g, '').length;
  let width = (cntrWidth / totalChars) * cardNode.textContent!.length;
  if (!cardNode.classList.contains('puzzle-first')) width += cardMargin;
  cardNode.style.width = `${width}px`;
};

export const updBtns = (sen: string, src: HTMLDivElement, tgt: HTMLDivElement, isAuto = false) => {
  const allMoved = areAllWordsMoved(sen, tgt);
  const correct = isSenCorrect(sen, tgt);
  const btnCheckParent = btnCheck.node.parentElement;
  const btnContParent = btnCont.node.parentElement;
  const audioBtn = hintField.node.querySelector('.hint-audio-btn');
  btnCheck.node.disabled = !allMoved;
  [...src.children, ...tgt.children].forEach((c) => c.classList.remove('correct', 'wrong'));
  if (allMoved && correct) {
    const senId = getSenId();
    if (senId && !isAuto) addKnown(senId);
    btnCont.node.disabled = false;
    if (btnCheckParent?.contains(btnCheck.node)) btnCheckParent.replaceChild(btnCont.node, btnCheck.node);
    if (!audioBtn) hintField.node.prepend(AudioBtn().node);
    const translation = getRndCur().words[getSenNum() - 1]?.textExampleTranslate || '';
    Lbl.setText(translation);
    updCardBg(true);
  } else if (btnContParent?.contains(btnCont.node)) {
    btnContParent.replaceChild(btnCheck.node, btnCont.node);
    if (audioBtn && !audioHintStorage.enabled) audioBtn.remove();
    if (!trHintStorage.enabled) Lbl.setText('');
    updCardBg(false);
  }
};

export const lockLastTarget = (res: BaseElement<'div'>) => {
  const targets = res.node.querySelectorAll('.cards-target');
  const lastTgt = targets[targets.length - 1];
  if (!lastTgt) return;
  const cards = lastTgt.querySelectorAll<HTMLDivElement>('.card');
  cards.forEach((card) => {
    const puzzle = card;
    puzzle.draggable = false;
    puzzle.classList.remove('dragging');
    puzzle.style.pointerEvents = 'none';
  });
};

export const attachCardClick = (sen: string, card: BaseElement<'div'>, src: HTMLDivElement, tgt: HTMLDivElement) => {
  card.on('click', () => {
    const parent = card.node.parentElement;
    if (parent === src) animateMove(card.node, tgt);
    else if (parent === tgt) animateMove(card.node, src);
    updBtns(sen, src, tgt);
  });
};

const isLastTarget = (cntr: HTMLElement) => {
  if (!cntr.classList.contains('cards-target')) return true;
  const targets = document.querySelectorAll('.cards-target');
  return targets[targets.length - 1] === cntr;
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
      if (!isLastTarget(cntr)) return;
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
