import React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  Avatar,
  ListItemAvatar,
  IconButton,
  ListItemSecondaryAction,
  AvatarProps,
  IconButtonProps,
  ListItemTextProps,
  Rating,
  Grid,
} from '@mui/material';

interface ILists {
  iconAvatar?: AvatarProps;
  listItemText?: ListItemTextProps;
  secondaryIcon?: IconButtonProps;
  ratingNumber?: number;
}

export default function Lists(prop: ILists) {
  return (
    <List>
      <ListItem>
        {prop.iconAvatar && (
          <ListItemAvatar>
            <Avatar {...prop.iconAvatar} />
          </ListItemAvatar>
        )}
        <Grid container direction="column">
          <Grid item>
            <ListItemText {...prop.listItemText} />
          </Grid>
          <Grid item>
            {prop.ratingNumber && (
              <Rating
                style={{ fontSize: '1.2rem' }}
                readOnly
                defaultValue={prop.ratingNumber}
              />
            )}
          </Grid>
        </Grid>
        {prop.secondaryIcon && (
          <ListItemSecondaryAction>
            <IconButton {...prop.secondaryIcon}></IconButton>
          </ListItemSecondaryAction>
        )}
      </ListItem>
    </List>
  );
}
