/// <reference types="react" />
import { IconsNames } from './constants';
interface IIconsProps {
  size?: number | 'small' | 'large' | 'default';
  color?: string | 'primary' | 'secondary';
  name: IconsNames;
}
declare function Icon({ size, color, name }: IIconsProps): JSX.Element;
declare namespace Icon {
  var defaultProps: {
    size: number;
    color: string;
  };
}
export default Icon;
