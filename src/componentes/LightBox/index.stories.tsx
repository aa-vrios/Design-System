import { ComponentMeta, ComponentStory } from '@storybook/react';
import React, { useState } from 'react';
import LightBox from './index';

export default {
  title: 'LightBox',
  component: LightBox,
} as ComponentMeta<typeof LightBox>;

const Template: ComponentStory<typeof LightBox> = (args) => {
  const [active, setActive] = useState(0);
  return (
    <LightBox
      {...args}
      active={active}
      gotoNext={() => setActive(active < arrayImgs.length - 1 ? active + 1 : 0)}
      gotoPrevious={() =>
        setActive(active > 0 ? active - 1 : arrayImgs.length - 1)
      }
    />
  );
};

const arrayImgs = [
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/220px-Image_created_with_a_mobile_phone.png"
    height={400}
    width={320}
    style={{ borderRadius: '8px' }}
  />,
  <img
    src="https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png"
    height={600}
    width={600}
  />,
  <img
    src="https://www.purina.es/sites/default/files/2021-12/Welcoming_hero.jpg"
    height={700}
    width={1200}
  />,
];

export const Standard = Template.bind({});

Standard.args = {
  open,
  imagesList: arrayImgs,
};
