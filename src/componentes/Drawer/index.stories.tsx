import React from 'react';
import Drawer from './index';
import {
  Star,
  EventNoteOutlined,
  AttachMoney,
  CreateOutlined,
  SaveAlt,
  CommentOutlined,
  CompareArrows,
  HandymanOutlined,
  SupportAgentOutlined,
  HelpOutlineOutlined,
  AnnouncementOutlined,
  LogoutOutlined,
  RateReviewOutlined,
  MoveToInboxOutlined,
  ExpandLess,
} from '@mui/icons-material';
import {
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Box,
  Collapse,
  Button,
} from '@mui/material';
import Avatar from '../Avatar';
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
    { text: 'List item', icon: <Star />, rightIcon: <Star /> },
    { text: 'List item', icon: <Star /> },
    { text: 'List item', icon: <Star /> },
    { text: 'List item', icon: <Star /> },
    { text: 'List item', icon: <Star />, rightIcon: <Star /> },
  ],
  body2: [
    { text: 'Gestor de reservas', icon: <EventNoteOutlined /> },
    { text: 'Tarifas y promociones', icon: <AttachMoney /> },
    { text: 'Editar anuncio', icon: <CreateOutlined /> },
    { text: 'Consultas', icon: <MoveToInboxOutlined /> },
    { text: 'Comentarios', icon: <CommentOutlined /> },
    { text: 'Intercambio turístico', icon: <CompareArrows /> },
    {
      text: 'Herramientas',
      icon: <HandymanOutlined />,
      rightIcon: <ExpandLess />,
      subitems: {
        item1: { text: 'Descargas', icon: <SaveAlt /> },
        item2: { text: 'Solicitar comentarios', icon: <RateReviewOutlined /> },
      },
    },
    { text: 'Soporte', icon: <SupportAgentOutlined /> },
    { text: 'Ayuda', icon: <HelpOutlineOutlined /> },
    { text: 'Sugerencias', icon: <AnnouncementOutlined /> },
    { text: 'Salir', icon: <LogoutOutlined /> },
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
