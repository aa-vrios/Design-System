import React from 'react';
import List from '../List';
import styles from './style';
import { styled } from '@mui/material';
import { AvatarProps, ListItemTextProps, Grid } from '@mui/material';
import Typography from '../Typography';

interface IValoration {
  iconAvatar?: AvatarProps;
  listItemText?: ListItemTextProps;
  ratingNumber?: number;
  coment?: string;
}

const StyledTypography = styled(Typography)(() => styles.typography);

export default function Valoration(prop: IValoration) {
  return (
    <>
      <List
        listItemText={prop.listItemText}
        iconAvatar={prop.iconAvatar}
        ratingNumber={prop.ratingNumber}
      />
      <StyledTypography variant="body2">{prop.coment}</StyledTypography>
    </>
  );
}
