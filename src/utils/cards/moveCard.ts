import type BaseComponent from '../dom/BaseElement.ts';

const moveCardOnClick = (card: BaseComponent<'div'>, targetContainer: BaseComponent<'div'>) => {
  card.on('click', () => targetContainer.node.append(card.node));
};

export default moveCardOnClick;
