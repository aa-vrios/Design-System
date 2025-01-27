import React from 'react';
import { Box, IconButton, Typography, styled } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const StyledTitle = styled(Typography)`
  font-family: 'Plus Jakarta Sans';
  font-size: 1rem;
  font-weight: 600;
`;

const FeedbackAdHeader = ({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) => {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
      <Box>
        <StyledTitle>{title}</StyledTitle>
      </Box>
      <Box>
        <IconButton data-testid="close-button" onClick={onClose} aria-label="close" sx={{ padding: 0 }}>
            <CloseIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default FeedbackAdHeader;