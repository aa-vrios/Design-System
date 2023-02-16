import React, { ReactNode } from 'react';
import { useTheme, styled, ButtonProps, Box } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from './../Typography';
import Button from '../Button';
import Illustration, { IllustrationSvgProps } from '../Illustration';

export interface IEmptyState {
  illustrationProps: IllustrationSvgProps;
  title: string;
  body: string | ReactNode[] | ReactNode[];
  variant?: 'start' | 'center' | 'end';
  buttonProps?: ButtonProps;
}

const StyledContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 1.5rem;
  max-width: 480px;
`;

const StyledTypography = styled(Typography)`
  font-weight: 700;
`;

const StyledBox = styled(Box)(
  ({ theme }) => `
  display: flex;
  align-items: center;
  width: 100%;
  margin: 0 auto;
  ${theme.breakpoints.up('sm')} {
    margin: initial;
  }
`,
);

const StyledTextContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  row-gap: 0.5rem;
`;
const StyledBodyTextContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
  align-items: center;
`;
const StyledButton = styled(Button)(
  (buttonProps) => `
  background-color: ${buttonProps?.color};
  padding: .5rem 1.375rem;
  font-weight: 600;
  text-transform: none;
`,
);

export default function EmptyState({
  illustrationProps,
  title,
  body,
  buttonProps,
  variant,
}: IEmptyState) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('sm'));
  const variantAlignText = () => {
    if (!variant || variant === 'center') {
      return 'center';
    } else if (variant === 'start') {
      return 'left';
    } else if (variant === 'end') {
      return 'right';
    } else return 'center';
  };
  const VariantJustifyContent = () => {
    if (!variant || variant === 'center') return 'center';
    if (variant && (variant === 'start' || variant === 'end')) {
      return `flex-${variant}`;
    } else return 'center';
  };
  return (
    <StyledContainer>
      <Box component="div">
        <StyledBox justifyContent={VariantJustifyContent()}>
          <Illustration {...illustrationProps} size={isDesktop ? 273 : 220} />
        </StyledBox>
      </Box>
      <StyledTextContainer component="div">
        <Box component="div">
          <StyledTypography
            variant="h5"
            children={title}
            align={variantAlignText()}
          />
        </Box>
        <StyledBodyTextContainer>
          {typeof body === 'string' ? (
            <Typography
              variant="body1"
              children={body}
              align={variantAlignText()}
            />
          ) : (
            body
          )}
        </StyledBodyTextContainer>
      </StyledTextContainer>
      {buttonProps ? (
        <StyledBox justifyContent={VariantJustifyContent()}>
          <StyledButton {...buttonProps} />
        </StyledBox>
      ) : null}
    </StyledContainer>
  );
}
