import * as El from '../../utils/dom/index.ts';

const GameHeader = (levelName: string = 'English Puzzle') => {
  const header = El.div({ className: 'game-header' });
  const title = El.h1({ text: levelName });
  header.append(title);
  return {
    header,
    setTitle: (name: string) => title.setText(name),
  };
};

export default GameHeader;
