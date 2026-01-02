import * as El from '../../utils/dom/index.ts';

const GameFooter = () => {
  const footer = El.div({ className: 'game-footer' });
  const btnContinue = El.button({ className: 'btn-continue', text: 'Continue', disabled: true });
  const setEnabled = (enabled: boolean) => {
    if (enabled) {
      btnContinue.removeAttr('disabled');
    } else {
      btnContinue.setAttr('disabled', 'true');
    }
  };
  footer.append(btnContinue);
  return { footer, btnContinue, setEnabled };
};

export default GameFooter;
