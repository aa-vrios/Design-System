import React from 'react';
import { Box, Button, styled } from '@mui/material';

const StyledButton = styled(Button)`
  font-family: 'Plus Jakarta Sans';
  text-transform: capitalize;
  font-size: 0.8125rem;
  font-weight: 600;
  color: white;
`;

const FeedbackAdFooter = ({
  nextScreen,
  cta,
  ctaBg,
  isSubmitting,
  onClick,
}: {
  nextScreen: boolean;
  cta: string;
  ctaBg: string;
  isSubmitting: boolean;
  onClick: () => void;
}) => {
  return (
    <Box
      display="flex"
      justifyContent="flex-end"
      marginTop={nextScreen ? '1.25rem' : '0'}
    >
      <StyledButton size="small" variant="contained" onClick={onClick}
        data-testid={!nextScreen ? 'next-button' : 'cta-button'}
        disabled={isSubmitting}
        sx={{
          backgroundColor: ctaBg,
          ":hover": { backgroundColor: ctaBg },
        }}
      >
        {nextScreen ? 'Enviar' : cta}
      </StyledButton>
    </Box>
  );
};

export default FeedbackAdFooter;
