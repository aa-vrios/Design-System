import React, { ReactNode, useEffect, useState } from 'react';
import { Modal, Box, IconButton, styled } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import Pause from '@mui/icons-material/Pause';
import PlayArrow from '@mui/icons-material/PlayArrow';

interface ILightBox {
  open: boolean;
  imagesList: ReactNode[];
  handleClose: () => void;
  gotoNext: () => void;
  gotoPrevious: () => void;
  active: number;
}
const Container = styled(Box)`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  background-color: rgb(12, 12, 12);
  justify-content: center;
  align-items: center;
`;
const Header = styled(Box)`
  position: absolute;
  width: 100vw;
  display: flex;
  justify-content: flex-end;
  top: 0;
  height: 60px;
  z-index: 11;
`;
const BodyBox = styled(Box)(
  ({ theme }) => `
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  position: relative;
  width: 100vw;
  height: 95vh;
  ${theme.breakpoints.up('sm')}{
    width: 80vw;
  }
`,
);
const BaseStylesButton = styled(IconButton)`
  color: rgba(255, 255, 255, 0.6);
  background-color: transparent;
  transition: all 0.5s;
  &:hover {
    color: white;
    background-color: transparent;
    transform: scale(1.1);
  }
`;
const CloseButton = styled(BaseStylesButton)`
  margin: 0;
  padding-left: 8px;
  justify-content: right;
`;
const PlayButton = styled(BaseStylesButton)`
  margin: 0;
  padding-left: 8px;
  justify-content: right;
`;
const ButtonLeft = styled(BaseStylesButton)`
  position: absolute;
  left: 1%;
  top: 50%;
  z-index: 10;
  padding-left: 8px;
  margin: 0;
`;
const ButtonRight = styled(BaseStylesButton)`
  position: absolute;
  right: 1%;
  top: 50%;
  z-index: 10;
  padding-right: 8px;
  margin: 0;
`;
function LightBox({
  open,
  active,
  imagesList,
  handleClose,
  gotoPrevious,
  gotoNext,
}: ILightBox) {
  const [playing, setPlaying] = useState(false);
  const [touchStart, setTouchStart] = useState<undefined | number>(undefined);
  const [touchEnd, setTouchEnd] = useState<undefined | number>(undefined);
  const handlePlaying = () => {
    setPlaying(!playing);
  };
  if (playing) {
    setTimeout(() => {
      setTimeout(() => {
        gotoNext();
      }, 3000);
    }, 1);
  }
  const handleKeyUp = (e: React.KeyboardEvent) => {
    switch (e.code) {
      case 'ArrowRight':
        gotoNext();
        break;
      case 'ArrowLeft':
        gotoPrevious();
        break;
      case 'Escape':
        handleClose();
        break;
      case 'Space':
        handlePlaying();
        break;
    }
  };
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX);
  };
  useEffect(() => {
    if (touchEnd && touchStart) {
      if (touchEnd > touchStart) {
        gotoPrevious();
      }
      if (touchEnd < touchStart) {
        gotoNext();
      }
    }
    setTouchEnd(undefined);
    setTouchStart(undefined);
  }, [touchEnd]);
  return (
    <Modal open={open}>
      <Container
        onKeyUp={handleKeyUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Header>
          <PlayButton onClick={handlePlaying}>
            {playing ? (
              <Pause fontSize="large" />
            ) : (
              <PlayArrow fontSize="large" />
            )}
          </PlayButton>
          <CloseButton onClick={handleClose}>
            <CloseIcon fontSize="large" />
          </CloseButton>
        </Header>
        <ButtonLeft onClick={gotoPrevious}>
          <ChevronLeftIcon fontSize="large" />
        </ButtonLeft>
        <BodyBox>{imagesList[active]}</BodyBox>
        <ButtonRight onClick={gotoNext}>
          <ChevronRightIcon fontSize="large" />
        </ButtonRight>
      </Container>
    </Modal>
  );
}

export default LightBox;
