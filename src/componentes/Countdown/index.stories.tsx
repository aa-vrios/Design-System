import React from 'react';
import Countdown from '.';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import AlarmIcon from '@mui/icons-material/Alarm';

export default {
  title: 'Countdown',
  component: Countdown,
} as ComponentMeta<typeof Countdown>;

const Tempĺate: ComponentStory<typeof Countdown> = (args) => (
  <Countdown {...args} />
);

const props = {
  limitTime: '2025-02-20 11:30:00',
};

export const Example = Tempĺate.bind({});
Example.args = {
  ...props,
};

export const CustomText = Tempĺate.bind({});
CustomText.args = {
  ...props,
  text: 'Vence en:',
  limitTime: '2025-02-20 00:15:00',
};

export const CustomIcon = Tempĺate.bind({});
CustomIcon.args = {
  ...props,
  icon: <AlarmIcon fontSize="medium" />,
};
