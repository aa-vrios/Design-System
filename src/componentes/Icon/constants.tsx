import Crown from './Icons/Crown';
import AirCondition from './Icons/AirCondition';
import FireDepartment from './Icons/FireDepartment';
import TikTok from './Icons/TikTok';

export const iconsRenders = { Crown, AirCondition, FireDepartment, TikTok };
export interface IIconsProps {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
export type IconsNames = keyof typeof iconsRenders;
