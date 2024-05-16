/// <reference types="react" />
export interface ILogoProps {
  anchor: 'none' | 'right' | 'bottom';
}
declare const Logo: ({ anchor, ...defaultProps }: ILogoProps) => JSX.Element;
export default Logo;
