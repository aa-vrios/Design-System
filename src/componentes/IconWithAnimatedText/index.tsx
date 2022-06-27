import React, { useState } from 'react';
import { Box, Collapse, CircularProgress, Grid } from '@mui/material';
import IconLabelButtons from '../iconButton';

export interface IconWithAnimatedTextProps {
  icon: React.ReactNode;
  children: string;
  anchor: 'left' | 'right';
  onClick: () => void;
}

const IconWithAnimatedText: React.FC<IconWithAnimatedTextProps> = (props) => {
  const { icon, children, anchor, onClick } = props;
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
};

export default IconWithAnimatedText;
