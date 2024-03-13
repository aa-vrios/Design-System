import { ButtonProps } from '@mui/material';
import { ReactNode } from 'react';

export interface EmptyStateProps {
  illustration: JSX.Element;
  title: string;
  body: string | ReactNode[];
  variant?: 'start' | 'center' | 'end';
  buttonProps?: ButtonProps;
}
