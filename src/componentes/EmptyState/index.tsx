import React from 'react';
import { styled, Box } from '@mui/material';
import Typography from './../Typography';
import Button from '../Button';
import { EmptyStateProps } from './index.type';
import {
  VariantJustifyContent,
  variantAlignText,
} from './utils/transformVariants';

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
  illustration,
  title,
  body,
  buttonProps,
  variant,
}: EmptyStateProps) {
  return (
    <StyledContainer>
      <Box component="div">
        <StyledBox justifyContent={VariantJustifyContent(variant)}>
          {illustration}
        </StyledBox>
      </Box>
      <StyledTextContainer component="div">
        <Box component="div">
          <StyledTypography
            variant="h5"
            children={title}
            align={variantAlignText(variant)}
          />
        </Box>
        <StyledBodyTextContainer>
          {typeof body === 'string' ? (
            <Typography
              variant="body1"
              children={body}
              align={variantAlignText(variant)}
            />
          ) : (
            body
          )}
        </StyledBodyTextContainer>
      </StyledTextContainer>
      {!!buttonProps && (
        <StyledBox justifyContent={VariantJustifyContent(variant)}>
          <StyledButton {...buttonProps} />
        </StyledBox>
      )}
    </StyledContainer>
  );
}
