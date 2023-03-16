import React from 'react';
import PaginationMui, { PaginationProps } from '@mui/material/Pagination';
import { useMediaQuery, useTheme } from '@mui/material';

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
    <PaginationMui
      variant="outlined"
      shape="rounded"
      size={ifScreenDevice()}
      {...props}
    />
  );
}
