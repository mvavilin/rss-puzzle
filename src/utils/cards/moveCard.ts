import type BaseComponent from '../dom/BaseElement.ts';

export const isSentenceCorrect = (sentence: string, target: BaseComponent<'div'>): boolean => {
  const currentSentence = Array.from(target.node.children)
    .map((el) => el.textContent?.trim() || '')
    .join(' ')
    .trim();
  return currentSentence === sentence;
};

const animateMove = (card: BaseComponent<'div'>, toContainer: HTMLElement) => {
  const cardNode = card.node;
  const rectBefore = cardNode.getBoundingClientRect();
  toContainer.append(cardNode);
  const rectAfter = cardNode.getBoundingClientRect();
  const deltaX = rectBefore.left - rectAfter.left;
  const deltaY = rectBefore.top - rectAfter.top;
  cardNode.style.transition = 'none';
  cardNode.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  requestAnimationFrame(() => {
    cardNode.style.transition = 'transform 0.3s ease';
    cardNode.style.transform = 'translate(0, 0)';
  });
};

const moveCardOnClick = (
  sentence: string,
  card: BaseComponent<'div'>,
  source: BaseComponent<'div'>,
  target: BaseComponent<'div'>,
  setEnabled: (enabled: boolean) => void,
) => {
  card.on('click', () => {
    const parentNode = card.node.parentElement;
    if (!parentNode) return;
    if (parentNode === source.node) {
      animateMove(card, target.node);
      card.node.classList.add('moved');
      setEnabled(isSentenceCorrect(sentence, target));
    } else if (parentNode === target.node) {
      animateMove(card, source.node);
      card.node.classList.remove('moved');
    }
  });
};

export default moveCardOnClick;
