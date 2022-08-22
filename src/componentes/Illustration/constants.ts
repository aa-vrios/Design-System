import Svg1 from './IllustrationSvgs/svg1';
import Svg2 from './IllustrationSvgs/svg2';
import Svg3 from './IllustrationSvgs/svg3';
import Svg4 from './IllustrationSvgs/svg4';
import Svg5 from './IllustrationSvgs/svg5';
import Svg6 from './IllustrationSvgs/svg6';
import Svg7 from './IllustrationSvgs/svg7';
import Svg8 from './IllustrationSvgs/svg8';
import Svg9 from './IllustrationSvgs/svg9';
import Svg10 from './IllustrationSvgs/svg10';
import Svg11 from './IllustrationSvgs/svg11';
import Svg12 from './IllustrationSvgs/svg12';
import Svg13 from './IllustrationSvgs/svg13';
import Svg14 from './IllustrationSvgs/svg14';
import Svg15 from './IllustrationSvgs/svg15';
import Svg16 from './IllustrationSvgs/svg16';

export const illustrationsRenders = {
  Svg1,
  Svg2,
  Svg3,
  Svg4,
  Svg5,
  Svg6,
  Svg7,
  Svg8,
  Svg9,
  Svg10,
  Svg11,
  Svg12,
  Svg13,
  Svg14,
  Svg15,
  Svg16,
} as const;
export interface ISvgProps {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
export type IllustrationsNames = keyof typeof illustrationsRenders;
