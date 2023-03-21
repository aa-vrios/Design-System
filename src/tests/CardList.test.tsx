import React from 'react';
import CardList from '../componentes/CardList';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

const imageFeatured = (
  <img
    height="194px"
    width="100%"
    src="https://fotos.alquilerargentina.com/v7/propiedades/rw18/rw18-Cabana-6BNSBYP9.jpg?p=listado_md"
    alt="imagen"
    style={{ objectFit: 'cover' }}
  />
);

describe('Componente CardList', () => {
  test('Renderizar CardList', () => {
    const { container } = render(
      <CardList
        image={imageFeatured}
        title="Cabañas con acceso al río San Antonio con vistas a las sierras"
        subtitle="San Antonio de Arredondo"
        isGold={false}
        isFeatured={false}
        isPremium={true}
        valoration={4.9}
        priceWithDiscount={3}
        price={27500}
        isFlexibleCancellation={true}
        isFreeCancellation={true}
        quantityTypologies={4}
        capacity={3}
        guestsPerNight={2}
        isNew={false}
        openUrl={() => console.log('hola')}
      />,
    );
    const component = container.querySelector('.MuiCard-root');
    expect(component).toBeInTheDocument();
  });
});
