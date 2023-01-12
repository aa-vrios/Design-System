import React, { ReactNode, useEffect, useState } from 'react';
import { Modal, Box, IconButton, styled } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import { Pause, PlayArrow } from '@mui/icons-material';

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
const CloseButton = styled(IconButton)`
  margin: 0;
  padding-left: 8px;
  color: #ffffff;
  justify-content: right;
  color: rgba(255, 255, 255, 0.6);
  background-color: transparent;
  transition: all 0.5s;
  &:hover {
    color: white;
    background-color: transparent;
    transform: scale(1.1);
  }
`;
const PlayButton = styled(IconButton)`
  margin: 0;
  padding-left: 8px;
  color: #ffffff;
  justify-content: right;
  color: rgba(255, 255, 255, 0.6);
  background-color: transparent;
  transition: all 0.5s;
  &:hover {
    color: white;
    background-color: transparent;
    transform: scale(1.1);
  }
`;
const ButtonLeft = styled(IconButton)`
  color: #ffffff;
  position: absolute;
  left: 1%;
  top: 50%;
  z-index: 10;
  color: rgba(255, 255, 255, 0.6);
  background-color: transparent;
  transition: all 0.5s;
  padding-left: 8px;
  margin: 0;
  &:hover {
    color: white;
    background-color: transparent;
    transform: scale(1.1);
  }
`;
const ButtonRight = styled(IconButton)`
  color: #ffffff;
  position: absolute;
  right: 1%;
  top: 50%;
  z-index: 10;
  color: rgba(255, 255, 255, 0.6);
  background-color: transparent;
  transition: all 0.5s;
  padding-right: 8px;
  margin: 0;
  &:hover {
    color: white;
    background-color: transparent;
    transform: scale(1.1);
  }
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
        onKeyUp={(e) => {
          if (e.code === 'ArrowRight') {
            gotoNext();
          }
          if (e.code === 'ArrowLeft') {
            gotoPrevious();
          }
          if (e.code === 'Escape') {
            handleClose();
          }
          if (e.code === 'Space') {
            handlePlaying();
          }
        }}
        onTouchStart={(e) => {
          setTouchStart(e.targetTouches[0].clientX);
        }}
        onTouchEnd={(e) => {
          setTouchEnd(e.changedTouches[0].clientX);
        }}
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
