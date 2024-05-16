import { ChangeEventHandler } from 'react';
export interface ISelect {
  nameOfTheKeyWithTheValue: string;
  nameOfTheKeyWithTheLabel: string;
  concatLabel: string;
  placeholder: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  name: string;
  data:
    | string[]
    | {
        [P: string]: string | number;
      }[];
  error: boolean;
  campo: string;
  variant: 'standard' | 'outlined' | 'filled' | undefined;
  helperText: string;
}
declare function Select({
  nameOfTheKeyWithTheValue,
  nameOfTheKeyWithTheLabel,
  concatLabel,
  placeholder,
  value,
  onChange,
  name,
  data,
  error,
  campo,
  variant,
  helperText,
}: ISelect): JSX.Element;
export default Select;
