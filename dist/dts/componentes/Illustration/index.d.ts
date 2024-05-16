/// <reference types="react" />
import { IllustrationsNames } from './constants';
export interface IllustrationSvgProps {
  size?: number | 'small' | 'large' | 'small';
  color?: string | 'primary' | 'secondary';
  name: IllustrationsNames;
}
declare function Illustration({
  size,
  color,
  name,
}: IllustrationSvgProps): JSX.Element;
declare namespace Illustration {
  var defaultProps: {
    size: number;
    color: string;
  };
}
export default Illustration;
