import React from 'react';
interface IAccordionProps {
  title: string;
  subtitle: string;
  body: string | React.ReactNode;
}
interface IAccordion {
  accordionProps: IAccordionProps[];
}
export default function Accordion({ accordionProps }: IAccordion): JSX.Element;
export {};
