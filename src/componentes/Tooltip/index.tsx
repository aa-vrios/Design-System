import React, { ReactNode } from 'react';
import TooltipMUI from '@mui/material/Tooltip';
import { Box } from '@mui/material';

interface TooltipProps {
  tooltipTitle: string;
  children: ReactNode;
  tooltipPlacement:
    | 'bottom-end'
    | 'bottom-start'
    | 'bottom'
    | 'left-end'
    | 'left-start'
    | 'left'
    | 'right-end'
    | 'right-start'
    | 'right'
    | 'top-end'
    | 'top-start'
    | 'top';
}

export default function Tooltip({
  tooltipTitle,
  children,
  tooltipPlacement,
  ...rest
}: TooltipProps) {
  return (
    <TooltipMUI title={tooltipTitle} placement={tooltipPlacement} {...rest}>
      <Box display="initial">{children}</Box>
    </TooltipMUI>
  );
}
