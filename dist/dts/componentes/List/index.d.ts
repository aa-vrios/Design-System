import { ReactElement, ReactNode } from 'react';
import { ListProps } from '@mui/material/List';
import { IItem } from './ListItem';
interface ILists extends Omit<ListProps, 'title'> {
  content: IItem[];
  outlined?: boolean;
  title?: ReactNode | ReactElement;
}
export default function List({ title, content, outlined }: ILists): JSX.Element;
export {};
