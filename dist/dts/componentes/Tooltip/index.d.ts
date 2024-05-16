/// <reference types="react" />
import { TooltipProps } from '@mui/material';
interface ITooltipProps extends TooltipProps {
  variant?: 'primary' | 'secondary';
}
declare function Tooltip(props: ITooltipProps): JSX.Element;
export default Tooltip;
