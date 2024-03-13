import { EmptyStateProps } from '../index.type';

export const variantAlignText = (variant: EmptyStateProps['variant']) => {
  if (!variant || variant === 'center') {
    return 'center';
  } else if (variant === 'start') {
    return 'left';
  } else if (variant === 'end') {
    return 'right';
  } else return 'center';
};
export const VariantJustifyContent = (variant: EmptyStateProps['variant']) => {
  if (!variant || variant === 'center') return 'center';
  if (variant && (variant === 'start' || variant === 'end')) {
    return `flex-${variant}`;
  } else return 'center';
};
