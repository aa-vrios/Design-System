import { ComponentMeta, ComponentStory } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import React from 'react';
import CyberMondayBanner from '.';

export default {
  title: 'CyberMondayBanner',
  component: CyberMondayBanner,
  argTypes: {
    mode: {
      control: {
        type: 'select',
        options: ['default', 'urgent'],
      },
    },
    title: {
      control: {
        type: 'text',
      },
    },
    subtitle: {
      control: {
        type: 'text',
      },
    },
    date: {
      control: {
        type: 'date',
      },
    },
    imageSrc: {
      control: {
        type: 'text',
      },
    },
    subtitleCta: {
      control: {
        type: 'text',
      },
    },
    cta: {
      control: {
        type: 'text',
      },
    },
  },
} as ComponentMeta<typeof CyberMondayBanner>;

const Template: ComponentStory<typeof CyberMondayBanner> = (args) => (
  <CyberMondayBanner {...args} />
);

export const DefaultBanner = Template.bind({});
DefaultBanner.args = {
  mode: 'default',
  title: '¡Sé parte del evento del año!',
  subtitle:
    'Más de 2 millones de personas estarán buscando alojamiento: ¡cuanto mayor sea tu descuento, mayores posibilidades de reservas!',
  date: new Date('2024-11-01'),
  imageSrc: 'https://dummyimage.com/150x110/000/fff&text=Flash+Sale',
  subtitleCta: '¡Activá tu descuento y asegurá tu lugar!',
  cta: 'Quiero participar',
  handleClose: action('Banner cerrado'),
  handleCta: action('CTA pulsado'),
};
