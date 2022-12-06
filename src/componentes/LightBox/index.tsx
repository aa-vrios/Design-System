import React, { ReactNode, useState } from 'react';
import { Modal, Box, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';

interface ILightBox {
  open: boolean;
  imagesList: ReactNode[];
  handleClose: () => void;
  active: number;
}

function LightBox({ open, active, imagesList, handleClose }: ILightBox) {
  const [currentImageIndex, setCurrentIndex] = useState(active);

  const gotoPrevious = () =>
    currentImageIndex > 0 && setCurrentIndex(currentImageIndex - 1);

  const gotoNext = () =>
    currentImageIndex + 1 < imagesList.length &&
    setCurrentIndex(currentImageIndex + 1);
  return (
    <Modal open={open}>
      <Box
        sx={{
          display: 'flex',
          height: '100%',
          width: '100%',
          flexDirection: 'column',
          padding: '1rem',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <IconButton sx={{ marginRight: '1rem' }} onClick={handleClose}>
            <CloseIcon fontSize="large" />
          </IconButton>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%',
          }}
        >
          <IconButton onClick={() => gotoPrevious}>
            <ChevronLeftIcon fontSize="large" />
          </IconButton>
          {imagesList[currentImageIndex]}
          <IconButton onClick={() => gotoNext}>
            <ChevronRightIcon fontSize="large" />
          </IconButton>
        </Box>
      </Box>
    </Modal>
  );
}

export default LightBox;
