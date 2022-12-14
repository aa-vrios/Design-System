import React from 'react';
import MUIDrawer, { DrawerProps as MUIDrawerProps } from '@mui/material/Drawer';
import styles from './style';

const Drawer: React.FC<MUIDrawerProps> = (props) => {
  const defaultProps = {
    PaperProps: { sx: styles.drawer, elevation: 8 },
    ...props,
  };

  return <MUIDrawer {...defaultProps} />;
};

export default Drawer;
