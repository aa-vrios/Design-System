import React, { ReactNode } from 'react';
import { List as ListMui } from '@mui/material';
import ListItem, { IItem } from './ListItem';

interface ILists {
  content?: IItem[];
  title?: ReactNode;
  paddingConf?: string;
}

export default function List({ title, content, paddingConf }: ILists) {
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
              paddingConf={paddingConf}
            >
              {children}
            </ListItem>
          ))
        : null}
    </ListMui>
  );
}
