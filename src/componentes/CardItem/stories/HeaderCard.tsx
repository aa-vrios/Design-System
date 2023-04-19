import { IconWithText, Button, Icon } from '../../../index';
import { Box, styled, useMediaQuery, useTheme } from '@mui/material';
import React, { useMemo } from 'react';
import {
  BookmarkBorder,
  WorkspacePremium,
  FavoriteBorder,
  FavoriteOutlined,
} from '@mui/icons-material';

type PropsTypes = 'isFeatured' | 'isGold' | 'isPremium' | 'isFavorite';

type Props = Record<PropsTypes, boolean>;

export interface IHeaderCard extends Props {
  imageUrl: string;
}

const StyledBoxFavorite = styled(Button)(
  ({ theme }) => `
    background: rgba(255, 255, 255, 0.8);
    border-radius: 4px;
    min-width: 28px;
    width: 28px;
    height: 28px;
    &:hover {
      background: linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
        rgba(255, 255, 255, 0.8);
    }
    &:focus > svg {
      color: ${theme.palette.primary.main};
    }
  `,
);

const StyledBadgeContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const StyledBadgeItem = styled(Box)`
  display: flex;
  width: fit-content;
  height: 28px;
  background-color: #fafafa;
  padding: 0.125rem 0.5rem 0.125rem 0.375rem;
  border-radius: 4px;
`;

const StyledImageContainer = styled(Box)`
  display: grid;
  width: 100%;
  height: 100%;
  position: relative;
  top: 0;
`;

const StyledContainerAbsolute = styled(Box)`
  display: flex;
  position: absolute;
  top: 0;
  width: 94%;
  justify-content: space-between;
  align-items: flex-start;
  padding: 8px;
`;

function HeaderCard({
  imageUrl,
  isFeatured,
  isGold,
  isPremium,
  isFavorite,
}: IHeaderCard) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const badgeList = useMemo(
    () => [
      {
        children: 'Destacado',
        icon: <BookmarkBorder color="primary" fontSize="small" />,
      },
      {
        children: 'Gold',
        icon: <WorkspacePremium color="secondary" fontSize="small" />,
      },
      {
        children: 'Premium',
        icon: <Icon name="Crown" color="#EC5A5A" size="small" />,
      },
    ],
    [],
  );

  return (
    <Box position="relative" width={isMobile ? '100%' : '255px'}>
      <StyledImageContainer>
        <img
          src={imageUrl}
          alt="imagen"
          height="194px"
          width={isMobile ? '255px' : '100%'}
          style={{ objectFit: 'cover' }}
        />
      </StyledImageContainer>
      <StyledContainerAbsolute>
        <StyledBadgeContainer>
          {[isFeatured, isGold, isPremium].map((badge, indexPosition) =>
            badge ? (
              <StyledBadgeItem>
                <IconWithText
                  children={badgeList[indexPosition].children}
                  icon={badgeList[indexPosition].icon}
                  anchor="left"
                />
              </StyledBadgeItem>
            ) : null,
          )}
        </StyledBadgeContainer>
        <StyledBoxFavorite
          onClick={() => {
            console.log('hola!');
          }}
        >
          {isFavorite ? (
            <FavoriteOutlined fontSize="small" color="primary" />
          ) : (
            <FavoriteBorder fontSize="small" htmlColor="rgba(0, 0, 0, 0.8)" />
          )}
        </StyledBoxFavorite>
      </StyledContainerAbsolute>
    </Box>
  );
}

export default HeaderCard;
