import { ReactNode } from 'react';
interface ILightBox {
  open: boolean;
  imagesList: ReactNode[];
  handleClose: () => void;
  gotoNext: () => void;
  gotoPrevious: () => void;
  active: number;
}
declare function LightBox({
  open,
  active,
  imagesList,
  handleClose,
  gotoPrevious,
  gotoNext,
}: ILightBox): JSX.Element;
export default LightBox;
