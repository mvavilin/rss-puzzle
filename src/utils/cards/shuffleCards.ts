const shuffleCards = <T>(cards: T[]): T[] => {
  return [...cards].sort(() => Math.random() - 0.5);
};

export default shuffleCards;
