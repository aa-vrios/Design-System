import React, { ReactElement, ReactNode } from 'react';
import ListMUI, { ListProps } from '@mui/material/List';
import ListItem, { IItem } from './ListItem';
import { Grid, styled } from '@mui/material';

interface ILists extends Omit<ListProps, 'title' | 'content'> {
  content: IItem[];
  outlined?: boolean;
  title?: ReactNode | ReactElement;
}

const StyledTitleWrapper = styled(Grid)`
  padding-inline-start: 16px;
`;

const outlinedStyle = {
  paddingTop: '0',
  paddingBottom: '0',
  boxShadow:
    '0px 3px 3px -2px rgba(0, 0, 0, 0.2), 0px 3px 4px rgba(0, 0, 0, 0.14), 0px 1px 8px rgba(0, 0, 0, 0.12)',
  borderRadius: '8px',
};

export default function List({ title, content, outlined }: ILists) {
  return (
    <ListMUI sx={outlined ? outlinedStyle : null}>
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
              lastItem={index === content.length - 1}
            />
          ))
        : null}
    </ListMUI>
  );
}
