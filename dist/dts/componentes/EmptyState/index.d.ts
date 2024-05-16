import { ReactNode } from 'react';
import { ButtonProps } from '@mui/material';
import { IllustrationSvgProps } from '../Illustration';
export interface IEmptyState {
  illustrationProps: IllustrationSvgProps;
  title: string;
  body: string | ReactNode[];
  variant?: 'start' | 'center' | 'end';
  buttonProps?: ButtonProps;
}
export default function EmptyState({
  illustrationProps,
  title,
  body,
  buttonProps,
  variant,
}: IEmptyState): JSX.Element;
