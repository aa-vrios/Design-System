import React from 'react';
import { LightBox } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

const arrayImgs = [
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/220px-Image_created_with_a_mobile_phone.png"
    height={600}
    width={1200}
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

describe('testeo de componente Icon', () => {
  test('Modal standard', () => {
    render(
      <LightBox
        open
        handleClose={() => console.log('close')}
        gotoNext={() => console.log('next')}
        gotoPrevious={() => console.log('Previous')}
        active={0}
        imagesList={arrayImgs}
      />,
    );

    const modal = screen.getByRole('presentation');
    expect(modal).toBeInTheDocument();
  });
});
