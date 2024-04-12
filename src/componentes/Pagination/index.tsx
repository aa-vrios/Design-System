import React from 'react';
import PaginationMui, { PaginationProps } from '@mui/material/Pagination';
import { styled, useMediaQuery, useTheme } from '@mui/material';

const StyledPagination = styled(PaginationMui)(
  ({ theme }) => `
  & .MuiPaginationItem-root {
    &.Mui-selected {
      border: 2px solid #0097a7 !important;
      color: #0097a7;
      background-color: #00acc14d;
    }
    &.MuiPaginationItem-rounded {
      border: 1px solid #26c6da;
    }
    &.MuiPaginationItem-ellipsis {
      border-radius: 0.375rem;
      height: 2rem;
      padding: 0.5rem;
      ${theme.breakpoints.down('sm')} {
        padding: 0;
      }
    }
  }
`,
);

export default function Pagination(props: PaginationProps) {
  const theme = useTheme();
  const ifScreenDevice = () => {
    if (!props.size) {
      const ruleSmallMobile = '(max-width:380px)';
      const isSmallMobile = useMediaQuery(ruleSmallMobile);
      if (isSmallMobile) {
        return 'small';
      }
      const ruleLargeMobile = '(min-width:380px) and (max-width:900px)';
      const isLargeMobile = useMediaQuery(ruleLargeMobile);
      if (isLargeMobile) {
        return 'medium';
      }
      const ruleIsDesktop = theme.breakpoints.up('lg');
      const isDesktop = useMediaQuery(ruleIsDesktop);
      if (isDesktop) {
        return 'large';
      }
    }
    return props.size;
  };
  return (
    <StyledPagination
      color="primary"
      variant="outlined"
      shape="rounded"
      size={ifScreenDevice()}
      {...props}
    />
  );
}
