import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import LightBox from './index';

export default {
  title: 'LightBox',
  component: LightBox,
} as ComponentMeta<typeof LightBox>;

const Template: ComponentStory<typeof LightBox> = (args) => (
  <LightBox {...args} />
);

const arrayImgs = [
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/220px-Image_created_with_a_mobile_phone.png"
    height={400}
    width={320}
    style={{ borderRadius: '8px' }}
  />,
  <img
    src="https://en.wikipedia.org/wiki/File:Italy-3104_-_Apollo_(5378415112).jpg"
    height={600}
    width={1200}
  />,
  <img
    src="https://tn.com.ar/resizer/F12RP304tEYrMmGpRFxkAutxdQ0=/1440x0/smart/filters:format(webp)/cloudfront-us-east-1.images.arcpublishing.com/artear/N5LGGLT2ZCWGQ6IXODIP4WUVVY.jpg"
    height={600}
    width={1200}
  />,
];

export const Standard = Template.bind({});
Standard.args = {
  open,
  imagesList: arrayImgs,
  active: 0,
};
