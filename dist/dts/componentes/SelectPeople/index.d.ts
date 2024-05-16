/// <reference types="react" />
import { ISelectPeople } from './interfaces';
export declare enum PeopleOptions {
  ADULTS = 'adults',
  CHILDREN = 'children',
  BABIES = 'babies',
  MASCOTAS = 'mascotas',
  TOTAL = 'total',
}
export default function SelectPeople({
  typologyMaxCapacity,
  persons: { adults, children, babies, mascotas, total },
  aceptaMascotas,
  changeProps,
  handleClose,
}: ISelectPeople): JSX.Element;
