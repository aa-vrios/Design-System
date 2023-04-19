import React from 'react';
import CardItem from '../componentes/CardItem';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import MainCard from '../componentes/CardItem/stories/MainCard';
import FooterCard from '../componentes/CardItem/stories/FooterCard';
import HeaderCard from '../componentes/CardItem/stories/HeaderCard';

const headerDefault = {
  imageUrl:
    'https://fotos.alquilerargentina.com/v7/propiedades/rw18/rw18-Cabana-6BNSBYP9.jpg?p=listado_md',
  isPremium: true,
  isFeatured: true,
  isFavorite: false,
  isGold: true,
};
const mainDefault = {
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isNew: false,
  capacity: 3,
  propertyType: 'Casa',
  valoration: 4.9,
};
const footerDefault = {
  quantityTypologies: 4,
  guestsPerNight: 2,
  price: 27500,
  isSiro: false,
  isFlexibleCancellation: false,
  isFreeCancellation: true,
};

describe('Componente CardList', () => {
  test('Renderizar CardList', () => {
    const { container } = render(
      <CardItem
        width={'780px'}
        height={'192px'}
        direction={'row'}
        firstComponent={<HeaderCard {...headerDefault} />}
        secondComponent={<MainCard {...mainDefault} />}
        thirdComponent={<FooterCard {...footerDefault} />}
      />,
    );
    const component = container.querySelector('.MuiBox-root');
    expect(component).toBeInTheDocument();
  });
});
