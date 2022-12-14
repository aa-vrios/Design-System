import React from 'react';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import Box from '@mui/material/Box';
import { styled } from '@mui/material';
import IconWithText from '../IconWithText';
import Typography from '../Typography';

const StyledBox = styled(Box)`
  background: #ebebeb;
  border-radius: 8px;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const StyledIconWithText = styled(IconWithText)`
  color: rgba(0, 0, 0, 0.54);
`;

export default function MediaPlaceholderImage() {
  return (
    <StyledBox>
      <StyledIconWithText icon={<ImageOutlinedIcon />} anchor="bottom">
        <Typography variant="body2">Sin fotos</Typography>
      </StyledIconWithText>
    </StyledBox>
  );
}
