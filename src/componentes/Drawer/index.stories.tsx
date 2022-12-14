import React from 'react';
import Drawer from './index';
import StarIcon from '@mui/icons-material/Star';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CreateOutlinedIcon from '@mui/icons-material/CreateOutlined';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import AnnouncementOutlinedIcon from '@mui/icons-material/AnnouncementOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import MoveToInboxOutlinedIcon from '@mui/icons-material/MoveToInboxOutlined';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Button from '../Button';
import Avatar from '../Avatar';
import Divider from '../Divider';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'Drawer',
  component: Drawer,
} as ComponentMeta<typeof Drawer>;

const Template: ComponentStory<typeof Drawer> = (args) => <Drawer {...args} />;

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    alignContent: 'space-between',
    justifyContent: 'center',
    height: '100vh',
    marginBottom: '.5rem',
  },
  header1: {
    fontWeight: 700,
    fontSize: 14,
    lineHeight: '48px',
    color: 'rgba(0, 0, 0, 0.6)',
  },
  header2: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    padding: '1rem',
    fontWeight: 700,
    fontSize: 16,
    lineHeight: '25.6px',
    color: 'hsla(0, 0%, 0%, 0.87)',
    width: '100%',
  },
  rightIcon: {
    marginInlineEnd: -4,
  },
  items: {
    width: '100%',
  },
  subitem: {
    paddingInlineStart: 4,
  },
  button: {
    backgroundColor: 'hsla(187, 100%, 38%, 1)',
    marginTop: 'auto',
    justifySelf: 'flex-end',
    fontWeight: 700,
    width: '90%',
    position: 'sticky',
    bottom: '.5rem',
  },
  wrapper: {
    width: '100%',
    marginBottom: '1rem',
  },
};

const props = {
  header1: 'Subheader',
  header2: 'CARLOS',
  body1: [
    { text: 'List item', icon: <StarIcon />, rightIcon: <StarIcon /> },
    { text: 'List item', icon: <StarIcon /> },
    { text: 'List item', icon: <StarIcon /> },
    { text: 'List item', icon: <StarIcon /> },
    { text: 'List item', icon: <StarIcon />, rightIcon: <StarIcon /> },
  ],
  body2: [
    { text: 'Gestor de reservas', icon: <EventNoteOutlinedIcon /> },
    { text: 'Tarifas y promociones', icon: <AttachMoneyIcon /> },
    { text: 'Editar anuncio', icon: <CreateOutlinedIcon /> },
    { text: 'Consultas', icon: <MoveToInboxOutlinedIcon /> },
    { text: 'Comentarios', icon: <CommentOutlinedIcon /> },
    { text: 'Intercambio turístico', icon: <CompareArrowsIcon /> },
    {
      text: 'Herramientas',
      icon: <HandymanOutlinedIcon />,
      rightIcon: <ExpandLessIcon />,
      subitems: {
        item1: { text: 'Descargas', icon: <SaveAltIcon /> },
        item2: {
          text: 'Solicitar comentarios',
          icon: <RateReviewOutlinedIcon />,
        },
      },
    },
    { text: 'Soporte', icon: <SupportAgentOutlinedIcon /> },
    { text: 'Ayuda', icon: <HelpOutlineOutlinedIcon /> },
    { text: 'Sugerencias', icon: <AnnouncementOutlinedIcon /> },
    { text: 'Salir', icon: <LogoutOutlinedIcon /> },
  ],
  list: () => (
    <List
      subheader={
        <ListSubheader sx={styles.header1}>{props.header1}</ListSubheader>
      }
    >
      {props.body1
        ? props.body1.map((item, index) =>
            index === 3 ? (
              <Box key={index}>
                <Divider />
                <ListItemButton>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                  {item.rightIcon ? (
                    <ListItemIcon sx={styles.rightIcon}>
                      {item.icon}
                    </ListItemIcon>
                  ) : null}
                </ListItemButton>
              </Box>
            ) : (
              <ListItemButton key={index}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
                {item.rightIcon ? (
                  <ListItemIcon sx={styles.rightIcon}>{item.icon}</ListItemIcon>
                ) : null}
              </ListItemButton>
            ),
          )
        : null}
    </List>
  ),
  menu: () => (
    <List
      subheader={
        <ListSubheader sx={styles.header2}>
          <Avatar variant="circular" />
          {props.header2}
        </ListSubheader>
      }
      sx={styles.container}
    >
      <Box sx={styles.wrapper}>
        {props.body2
          ? props.body2.map((item, index) =>
              index === 7 || index === 0 ? (
                <Box key={index} sx={styles.items}>
                  <Divider />
                  <ListItemButton>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} />
                    {item.rightIcon ? (
                      <ListItemIcon sx={styles.rightIcon}>
                        {item.rightIcon}
                      </ListItemIcon>
                    ) : null}
                  </ListItemButton>
                </Box>
              ) : (
                <Box key={index} sx={styles.items}>
                  <ListItemButton>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} />
                    {item.rightIcon ? (
                      <ListItemIcon sx={styles.rightIcon}>
                        {item.rightIcon}
                      </ListItemIcon>
                    ) : null}
                  </ListItemButton>
                  {item.subitems ? (
                    <Collapse in={true}>
                      <List>
                        <ListItemButton sx={styles.subitem}>
                          <ListItemIcon>
                            {item.subitems.item1.icon}
                          </ListItemIcon>
                          <ListItemText primary={item.subitems.item1.text} />
                        </ListItemButton>
                        <ListItemButton sx={styles.subitem}>
                          <ListItemIcon>
                            {item.subitems.item2.icon}
                          </ListItemIcon>
                          <ListItemText primary={item.subitems.item2.text} />
                        </ListItemButton>
                      </List>
                    </Collapse>
                  ) : null}
                </Box>
              ),
            )
          : null}
      </Box>
      <Button variant="contained" sx={styles.button}>
        Instalar aplicación
      </Button>
    </List>
  ),
};

export const Empty = Template.bind({});
Empty.args = {
  variant: 'permanent',
};

export const Lista = Template.bind({});
Lista.args = {
  variant: 'permanent',
  children: props.list(),
};

export const Menu = Template.bind({});
Menu.args = {
  variant: 'permanent',
  children: props.menu(),
};
