import React, { ReactElement, ReactNode } from 'react';
import ListMUI, { ListProps } from '@mui/material/List';
import ListItem, { IItem } from './ListItem';
import { Grid, styled } from '@mui/material';

interface ILists extends Omit<ListProps, 'title'> {
  content: IItem[];
  outlined?: boolean;
  title?: ReactNode | ReactElement;
}

export interface IOutlined {
  outlined?: 1 | 0;
}

const StyledTitleWrapper = styled(Grid)`
  padding-inline-start: 16px;
`;

export default function List({ title, content, outlined }: ILists) {
  return (
    <ListMUI>
      {title ? <StyledTitleWrapper item>{title}</StyledTitleWrapper> : null}
      {content && content.length > 0
        ? content.map((item, index) => (
            <ListItem
              key={`k-${title}-${index}`}
              avatar={item.avatar}
              primaryIcon={item.primaryIcon}
              secondaryAction={item.secondaryAction}
              primaryContent={item.primaryContent}
              secondaryContent={item.secondaryContent}
              outlined={outlined}
            />
          ))
        : null}
    </ListMUI>
  );
}
