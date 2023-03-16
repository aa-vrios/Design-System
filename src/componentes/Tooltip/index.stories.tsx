import React from 'react';
import { Meta } from '@storybook/react';
import Tooltip from './index';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export default {
  component: Tooltip,
  title: 'Tooltip',
} as Meta;

export const DefaultLeft = () => (
  <Tooltip tooltipTitle="Soy un tooltip" tooltipPlacement="left">
    Tooltip!
  </Tooltip>
);

export const TooltipBookingSummary = () => (
  <Tooltip
    tooltipTitle="Elegí las fechas de llegada y de salida para ver el precio exacto"
    tooltipPlacement="left"
  >
    <InfoOutlinedIcon fontSize="small" color="inherit" />
  </Tooltip>
);

export const TooltipCardValueOffer = () => (
  <Tooltip
    tooltipTitle="Elegí las fechas de llegada y de salida para ver el precio exacto"
    tooltipPlacement="left"
  >
    <InfoOutlinedIcon fontSize="small" color="inherit" />
  </Tooltip>
);
