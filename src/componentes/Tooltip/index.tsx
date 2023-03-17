import React from 'react';
import TooltipMUI, { TooltipProps } from '@mui/material/Tooltip';
import { Box } from '@mui/material';

export default function Tooltip({
  title,
  children,
  placement,
  ...props
}: TooltipProps) {
  return (
    <TooltipMUI title={title} placement={placement} {...props}>
      <Box display="initial">{children}</Box>
    </TooltipMUI>
  );
}
