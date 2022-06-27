import React from 'react';
import BreadcrumbsMUI from '@mui/material/Breadcrumbs'; //cambio el nombre para que no choque con el de mi componente
import Link from '../Link/Index';
import { LinkProps } from '@mui/material';

interface IBreadcrums {
  linkAttribute: LinkProps[];
  separator: string;
}

export default function Breadcrumbs({ linkAttribute, separator }: IBreadcrums) {
  return (
    <BreadcrumbsMUI aria-label="breadcrums" separator={separator}>
      {linkAttribute.map((data, index) => {
        return <Link {...data} key={index} />;
      })}
    </BreadcrumbsMUI>
  );
}
