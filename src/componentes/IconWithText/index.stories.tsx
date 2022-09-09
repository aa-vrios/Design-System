import React from 'react';
import IconWithText from './index';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@mui/icons-material/Search';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'IconWithText',
  component: IconWithText,
} as ComponentMeta<typeof IconWithText>;

const Template: ComponentStory<typeof IconWithText> = (args) => (
  <IconWithText {...args} />
);

export const Left = Template.bind({});
Left.args = {
  children: 'Label',
  icon: <ExpandMoreIcon />,
  anchor: 'left',
};

export const Right = Template.bind({});
Right.args = {
  children: 'Label',
  icon: <ExpandMoreIcon />,
  anchor: 'right',
};

export const Bottom = Template.bind({});
Bottom.args = {
  children: 'Label',
  icon: <SearchIcon />,
  anchor: 'bottom',
};
