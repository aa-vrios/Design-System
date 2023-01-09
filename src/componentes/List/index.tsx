import React from 'react';
import ListMUI, { ListProps } from '@mui/material/List';
import ListItem, { IItem } from './ListItem';

interface ILists extends Omit<ListProps, 'title'> {
  content?: IItem[];
  outlined?: boolean;
  title?: React.ReactNode | React.ReactElement;
}

export interface IOutlined {
  outlined?: 1 | 0;
}

export default function List({ title, content }: ILists) {
  return (
    <ListMUI key={`k-${title}`}>
      {title ? <ListItem>{title}</ListItem> : null}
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
