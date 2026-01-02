import type BaseComponent from '../dom/BaseElement.ts';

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

const moveCardOnClick = (card: BaseComponent<'div'>, source: BaseComponent<'div'>, target: BaseComponent<'div'>) => {
  card.on('click', () => {
    const parentNode = card.node.parentElement;
    if (!parentNode) return;
    if (parentNode === source.node) {
      animateMove(card, target.node);
      card.node.classList.add('moved');
    } else if (parentNode === target.node) {
      animateMove(card, source.node);
      card.node.classList.remove('moved');
    }
  });
};

export default moveCardOnClick;
