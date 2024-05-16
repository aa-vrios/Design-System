/// <reference types="react" />
export interface IMainCard {
  title: string;
  subtitle: string;
  isNew: boolean;
  valoration: number;
  capacity: number;
  propertyType: string;
}
declare const Main: ({
  title,
  subtitle,
  isNew,
  valoration,
  capacity,
  propertyType,
}: IMainCard) => JSX.Element;
export default Main;
