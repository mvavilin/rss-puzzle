import './Field.css';
import * as El from '../../utils/dom/index.ts';

interface FieldProps {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  minLength?: number;
}

const Field = ({ label, id, type = 'text', required = false, minLength = 0 }: FieldProps) =>
  El.div(
    { className: 'field' },
    El.label({ text: label, for: id }),
    El.input({
      id,
      type,
      required,
      minLength,
      className: 'input-field',
    }),
  );

export default Field;
