import React from 'react';
import { Meta } from '@storybook/react';
import Tooltip from './index';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Typography from '../Typography';

export default {
  component: Tooltip,
  title: 'Tooltip',
} as Meta;

export const DefaultLeft = () => (
  <Tooltip title="Soy un tooltip" placement="right">
    <Typography display="inline">Tooltip!</Typography>
  </Tooltip>
);

export const TooltipBookingSummary = () => (
  <Tooltip
    title="Elegí las fechas de llegada y de salida para ver el precio exacto"
    placement="left"
  >
    <InfoOutlinedIcon fontSize="small" color="inherit" />
  </Tooltip>
);

export const TooltipCardValueOffer = () => (
  <Tooltip
    title="Elegí las fechas de llegada y de salida para ver el precio exacto"
    placement="left"
  >
    <InfoOutlinedIcon fontSize="small" color="inherit" />
  </Tooltip>
);
