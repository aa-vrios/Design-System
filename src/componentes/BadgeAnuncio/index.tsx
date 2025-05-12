/* eslint-disable @typescript-eslint/indent */
import React, { ReactNode } from 'react';
import { styled } from '@mui/material';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import InventoryOutlinedIcon from '@mui/icons-material/InventoryOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';

import IconWithText from '../IconWithText';
import Grid from '../Grid';
import Crown from '../Icon/Icons/Crown';

export enum BadgeTypes {
  gold = 'gold',
  featured = 'featured',
  premium = 'premium',
  municipalAuthorization = 'municipalAuthorization',
  onlineBooking = 'onlineBooking',
  classic = 'classic',
  inmediateBooking = 'inmediateBooking',
}

interface IBadgeAnuncio {
  badge: BadgeTypes;
  text: ReactNode;
  background?: boolean;
  size?: 'small';
}

const StyledBadge = styled(Grid)(
  ({ theme }) => `
  justify-content: center;
  align-items: center;
  width: fit-content;
  padding: ${
    theme.breakpoints.up('sm') ? '2px 8px 2px 6px;' : '1px 4px 1px 3px;'
  };
  border-radius: 4px;
`,
);

const GoldIcon = styled(WorkspacePremiumOutlinedIcon)`
  color: #fbc02d;
`;

const FeaturedIcon = styled(BookmarkBorderOutlinedIcon)`
  color: #00acc1;
`;

const MunicipalAuthorizationIcon = styled(InventoryOutlinedIcon)`
  color: #2e7d32;
`;

const OnlineBookingIcon = styled(EventAvailableOutlinedIcon)(
  ({ theme }) => `
  color: ${theme.palette.primary.main};
`,
);

const InmediateBookingIcon = styled(EventAvailableIcon)`
  color: #2e7d32;
`;

export default function BadgeAnuncio({
  badge,
  text,
  background,
  size,
}: IBadgeAnuncio) {
  let badgeIcon: ReactNode;

  switch (badge) {
    case 'gold':
      badgeIcon = <GoldIcon />;
      break;
    case 'featured':
      badgeIcon = <FeaturedIcon />;
      break;
    case 'premium':
      badgeIcon = <Crown width={24} height={24} color="red" />;
      break;
    case 'municipalAuthorization':
      badgeIcon = <MunicipalAuthorizationIcon />;
      break;
    case 'onlineBooking':
      badgeIcon = <OnlineBookingIcon color="primary" />;
      break;
    case 'inmediateBooking':
      badgeIcon = <InmediateBookingIcon />;
      break;
    default:
      break;
  }

  const isOnlineBooking = badge === 'onlineBooking';

  const getBackgroundColor = () => {
    if (!background) {
      return 'none';
    }

    if (isOnlineBooking) {
      return 'rgba(0, 172, 193, 0.08)';
    }

    return '#fafafa';
  };

  const backgroundColor = getBackgroundColor();
  const badgeSize = size === 'small' ? '12px' : 'initial';

  return (
    <StyledBadge container bgcolor={backgroundColor}>
      <IconWithText
        display="flex"
        icon={badgeIcon}
        anchor="left"
        color={isOnlineBooking ? 'primary' : 'inherit'}
        fontSize={badgeSize}
        alignItems="center"
      >
        {text}
      </IconWithText>
    </StyledBadge>
  );
}
