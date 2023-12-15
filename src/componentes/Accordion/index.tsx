import React from 'react';
import AccordionMui from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails'; //cambio el nombre para que no choque con el de mi componente
import { styled } from '@mui/material';
import Typography from '../Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Grid from '../Grid';

interface IAccordionProps {
  title: string;
  subtitle: string;
  body: string | React.ReactNode;
}
export interface IAccordion {
  accordionProps: IAccordionProps[];
}

const StyledAccordion = styled(AccordionMui)`
  background-color: transparent;
`;

export default function Accordion({ accordionProps }: IAccordion) {
  return (
    <>
      {accordionProps.map((elemento, i) => (
        <StyledAccordion key={i} disableGutters>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{elemento.title}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container flexDirection="column">
              <Grid item>
                <Typography variant="body1">{elemento.subtitle}</Typography>
              </Grid>
              <Grid item>
                <Typography variant="body2">{elemento.body}</Typography>{' '}
              </Grid>
            </Grid>
          </AccordionDetails>
        </StyledAccordion>
      ))}
    </>
  );
}
