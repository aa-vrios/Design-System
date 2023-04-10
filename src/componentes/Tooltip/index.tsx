import React from 'react';
import { Tooltip as TooltipMui, TooltipProps } from '@mui/material';

function Tooltip(props: TooltipProps) {
  return <TooltipMui {...props} />;
}

export default Tooltip;
