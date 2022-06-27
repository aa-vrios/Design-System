import React from 'react';
import {
  Drawer as MUIDrawer,
  DrawerProps as MUIDrawerProps,
} from '@mui/material';
import styles from './style';

const Drawer: React.FC<MUIDrawerProps> = (props) => {
  const defaultProps = {
    PaperProps: { sx: styles.drawer, elevation: 8 },
    ...props,
  };

  return <MUIDrawer {...defaultProps} />;
};

export default Drawer;
