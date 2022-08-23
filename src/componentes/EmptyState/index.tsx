import React from 'react';
import { Grid, useMediaQuery, useTheme, styled } from '@mui/material';
import Typography from './../Typography';

export interface IEmptyState {
  illustration: string; // cambiar a React.Node;
  title: string;
  body: string;
  button?: React.ReactNode;
}

const StyledTypography = styled(Typography)`
  font-weight: 700;
`;

export default function EmptyState({
  illustration,
  title,
  body,
  button,
}: IEmptyState) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('sm'));

  const StyledDiv = styled(`div`)`
    height: ${isDesktop ? '305px' : '197px'};
    width: ${isDesktop ? '273px' : '220px'};
    margin: 0 auto;
    background-color: gray;
    ${theme.breakpoints.up('sm')} {
      margin: initial;
    }
  `;

  return (
    <Grid
      container
      justifyContent={isDesktop ? 'flex-start' : 'center'}
      spacing={3}
    >
      <Grid item xs={12}>
        <StyledDiv>{illustration}</StyledDiv>
      </Grid>
      <Grid item container spacing={1}>
        <Grid item>
          <StyledTypography variant="h5" children={title} />
        </Grid>
        <Grid item component="main">
          <Typography variant="body1" children={body} />
        </Grid>
      </Grid>
      {button && <Grid item>{button}</Grid>}
    </Grid>
  );
}
