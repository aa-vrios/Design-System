import React from 'react';
import { Modal } from '../src';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Modal component', () => {
  test('Modal standard', () => {
    render(
      <Modal
        texto="hi! i'm a modal!"
        titulo="Title of a modal"
        open
        onClose={() => {
          console.log('close');
        }}
        onAceptar={() => {
          console.log('close');
        }}
      />,
    );

    const modal = screen.getByText("hi! i'm a modal!");
    expect(modal).toBeInTheDocument();
  });
});
