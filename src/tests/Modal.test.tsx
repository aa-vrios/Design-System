/* eslint-disable @typescript-eslint/no-empty-function */
import React from 'react';
import { Modal, Button } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { VARIANTS } from '../componentes/Modal';

describe('Modal component', () => {
  test('Modal standard', () => {
    render(
      <Modal
        variant={VARIANTS.MODAL}
        title="Title of a modal"
        open
        handleClose={() => {}}
      >
        hi! i'm a modal!
      </Modal>,
    );

    const modal = screen.getByText("hi! i'm a modal!");
    expect(modal).toBeInTheDocument();
  });
});

describe('Dialog', () => {
  test('Extra Small Dialog', () => {
    render(
      <Modal
        variant={VARIANTS.DIALOG}
        title="dialog title"
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="xs"
      >
        hola
      </Modal>,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('444px');
  });
  test('Small modal', () => {
    render(
      <Modal
        variant={VARIANTS.DIALOG}
        title="dialog title"
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="small"
      >
        hola
      </Modal>,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('600px');
  });
  test('Medium modal', () => {
    render(
      <Modal
        variant={VARIANTS.DIALOG}
        title="dialog title"
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="medium"
      >
        hola
      </Modal>,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('900px');
  });
  test('Large modal', () => {
    render(
      <Modal
        variant={VARIANTS.DIALOG}
        title="dialaasasog title"
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="large"
      >
        hola
      </Modal>,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('1200px');
  });
});
