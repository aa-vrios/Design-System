import Crown from './Icons/Crown';
import AirCondition from './Icons/AirCondition';
import FireDepartment from './Icons/FireDepartment';
import TikTok from './Icons/TikTok';
export declare const iconsRenders: {
  Crown: typeof Crown;
  AirCondition: typeof AirCondition;
  FireDepartment: typeof FireDepartment;
  TikTok: typeof TikTok;
};
export interface IIconsProps {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
export declare type IconsNames = keyof typeof iconsRenders;
