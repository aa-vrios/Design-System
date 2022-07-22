import React from 'react';
import { Breadcrumbs as BreadcrumbsMUI } from '@mui/material'; //cambio el nombre para que no choque con el de mi componente
import Link from '../Link';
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
