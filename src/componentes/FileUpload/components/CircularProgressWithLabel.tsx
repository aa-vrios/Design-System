import { Box, CircularProgress, styled, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';

interface ICircularProgressWithLabelProps {
  value: number; 
}

const ProgressText = styled(Box)({
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const CircularProgressWithLabel: React.FC<ICircularProgressWithLabelProps> = ({ value }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  useEffect(() => {
    if (value === 100 && !isCompleted) {
      setIsCompleted(true);
    }
  }, [value, isCompleted]);

  return (
    <>
      {value !== 100 && (
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
          <CircularProgress variant="determinate" value={value} />
          <ProgressText>
            <Typography variant="caption" component="div" color="textSecondary">
              {/*isCompleted ? '100%' : `${Math.round(value)}%`*/}
            </Typography>
          </ProgressText>
        </Box>
      )}
    </>
  );
};

export default CircularProgressWithLabel;
