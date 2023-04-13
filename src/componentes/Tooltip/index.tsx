import React from 'react';
import {
  Tooltip as TooltipMui,
  TooltipProps,
  styled,
  tooltipClasses,
} from '@mui/material';
interface ITooltipProps extends TooltipProps {
  variant?: 'primary' | 'secondary';
}
const StyledTooltip = styled(({ className, ...props }: ITooltipProps) => (
  <TooltipMui {...props} classes={{ popper: className }} />
))(({ theme, variant }) => {
  if (!variant || variant === 'primary') return;
  if (variant === 'secondary') {
    return {
      [`& .${tooltipClasses.arrow}`]: {
        color: theme.palette.secondary.main,
      },
      [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.text.primary,
        fontSize: theme.typography.pxToRem(10),
      },
    };
  }
});

function Tooltip(props: ITooltipProps) {
  return <StyledTooltip {...props} />;
}

export default Tooltip;
