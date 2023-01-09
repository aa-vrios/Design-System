import React from 'react';
import ListMUI, { ListProps } from '@mui/material/List';
import ListItem, { IItem } from './ListItem';
import Typography from '../Typography';

interface ILists extends ListProps {
  content?: IItem[];
  outlined?: boolean;
}

interface IListTitle {
  title?: React.ReactNode;
}

export interface IOutlined {
  outlined?: 1 | 0;
}

export default function List({
  title,
  content,
  outlined,
}: ILists & IListTitle) {
  return (
    <ListMUI key={`k-${title}`}>
      {title && <Typography>{title}</Typography>}
      {content
        ? content.length > 0 &&
          content.map(
            (
              {
                avatar,
                secondaryIcon,
                primaryContent,
                secondaryContent,
                primaryIcon,
                outlined,
              },
              index,
            ) => (
              <ListItem
                key={`k-${title}-${index}`}
                avatar={avatar}
                primaryIcon={primaryIcon}
                secondaryIcon={secondaryIcon}
                primaryContent={primaryContent}
                secondaryContent={secondaryContent}
                outlined={outlined}
              />
            ),
          )
        : null}
    </ListMUI>
  );
}
