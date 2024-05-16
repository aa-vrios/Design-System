/// <reference types="react" />
import { LinkProps } from '@mui/material';
interface IBreadcrums {
  linkAttribute: LinkProps[];
  separator: string;
}
export default function Breadcrumbs({
  linkAttribute,
  separator,
}: IBreadcrums): JSX.Element;
export {};
