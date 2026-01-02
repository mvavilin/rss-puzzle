import type BaseComponent from '../dom/BaseElement.ts';

const applyCardSizes = (sentence: string, cards: BaseComponent<'div'>[], container: BaseComponent<'div'>): void => {
  const containerWidth = container.node.getBoundingClientRect().width;
  if (!containerWidth) return;
  const words = sentence.split(' ');
  const totalChars = words.reduce((sum, w) => sum + w.length, 0);
  cards.forEach((card, index) => {
    const cardNode = card.node;
    const wordLength = words[index]!.length;
    const width = (containerWidth / totalChars) * wordLength;
    cardNode.style.width = `${width}px`;
  });
};

export default applyCardSizes;
