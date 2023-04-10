import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Tooltip from './index';
import { InfoOutlined } from '@mui/icons-material';

export default {
  title: 'Tooltip',
  component: Tooltip,
} as ComponentMeta<typeof Tooltip>;

const Template: ComponentStory<typeof Tooltip> = (args) => (
  <Tooltip {...args} />
);

export const TooltipTemplate = Template.bind({});
TooltipTemplate.args = {
  title: 'Titulo',
  children: <InfoOutlined />,
};
