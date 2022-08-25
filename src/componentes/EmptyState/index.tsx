import React from 'react';
import { Grid, useMediaQuery, useTheme, styled } from '@mui/material';
import Typography from './../Typography';
import Button from '../Button';
import Illustration from '../Illustration';
import { IllustrationSvgProps } from '../Illustration';
import type { ButtonProps } from '@mui/material';

export interface IEmptyState {
  illustrationProps: IllustrationSvgProps;
  title: string;
  body: string;
  buttonProps?: ButtonProps;
}

const StyledContainer = styled(Grid)`
  max-width: 480px;
`;

const StyledTypography = styled(Typography)`
  font-weight: 700;
`;

export default function EmptyState({
  illustrationProps,
  title,
  body,
  buttonProps,
}: IEmptyState) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('sm'));

  const StyledDiv = styled(`div`)(
    (isDesktop) => `
    width: ${isDesktop ? '273px' : '220px'};
    margin: 0 auto;
    ${theme.breakpoints.up('sm')} {
      margin: initial;
    }
  `,
  );

  const StyledButton = styled(Button)(
    (buttonProps) => `
    background-color: ${buttonProps?.color};
    padding: 1rem 1.5rem;
    font-weight: 600;
  `,
  );

  return (
    <StyledContainer
      container
      justifyContent={isDesktop ? 'flex-start' : 'center'}
      spacing={3}
    >
      <Grid item xs={12}>
        <StyledDiv>
          <Illustration {...illustrationProps} size={isDesktop ? 273 : 220} />
        </StyledDiv>
      </Grid>
      <Grid item container spacing={1}>
        <Grid item xs={12}>
          <StyledTypography
            variant="h5"
            children={title}
            align={isDesktop ? 'left' : 'center'}
          />
        </Grid>
        <Grid item component="main">
          <Typography
            variant="body1"
            children={body}
            align={isDesktop ? 'left' : 'center'}
          />
        </Grid>
      </Grid>
      {buttonProps && (
        <Grid item>
          <StyledButton {...buttonProps} />
        </Grid>
      )}
    </StyledContainer>
  );
}
