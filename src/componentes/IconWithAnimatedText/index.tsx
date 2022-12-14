import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '../Grid';
import IconLabelButtons from '../IconButton';

export interface IconWithAnimatedTextProps {
  icon: React.ReactNode;
  children: string;
  anchor: 'left' | 'right';
  onClick: () => void;
}

function IconWithAnimatedText({
  icon,
  children,
  anchor,
  onClick,
}: IconWithAnimatedTextProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showText, setShowText] = useState(false);

  const clickHandler = () => {
    setShowText(true);
    if (showText) {
      setShowText(false);
      setIsLoading(true);
      //funcion que se dispara en el segundo click.
      onClick();
    }
  };

  return (
    <Grid
      container
      alignItems="center"
      flexDirection={anchor === 'right' ? 'row-reverse' : 'row'}
    >
      <Grid item>
        <IconLabelButtons
          onClick={clickHandler}
          disabled={isLoading}
          startIcon={!isLoading ? icon : <CircularProgress size="1.25rem" />}
        />
      </Grid>
      <Grid item>
        <Collapse orientation="horizontal" in={showText} {...{ timeout: 500 }}>
          <Box>{children}</Box>
        </Collapse>
      </Grid>
    </Grid>
  );
}

export default IconWithAnimatedText;
