import React, { ReactNode } from 'react';
import { List as ListMui } from '@mui/material';
import ListItem, { IItem } from './ListItem';

interface ILists extends Pick<IItem, 'itemPadding'> {
  content?: IItem[];
  title?: ReactNode;
  itemPadding?: IItem['itemPadding'];
}

export default function List({ title, content, itemPadding }: ILists) {
  return (
    <ListMui key={`k-${title}`}>
      {title && <ListItem>{title}</ListItem>}
      {content
        ? content.length > 0 &&
          content?.map(({ iconAvatar, secondaryIcon, children }, index) => (
            <ListItem
              key={`k-${title}-${index}`}
              iconAvatar={iconAvatar}
              secondaryIcon={secondaryIcon}
              itemPadding={itemPadding}
            >
              {children}
            </ListItem>
          ))
        : null}
    </ListMui>
  );
}
