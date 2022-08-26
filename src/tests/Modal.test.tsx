import React from 'react';
import { Modal, Button } from '..';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Modal component', () => {
  test('Modal standard', () => {
    render(
      <Modal
        variant="modal"
        body="hi! i'm a modal!"
        title="Title of a modal"
        open
        handleClose={() => {
          console.log('close');
        }}
      />,
    );

    const modal = screen.getByText("hi! i'm a modal!");
    expect(modal).toBeInTheDocument();
  });
});

describe('Dialog', () => {
  test('Extra Small Dialog', () => {
    render(
      <Modal
        variant={'dialog'}
        title={'dialog title'}
        body={'hola'}
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="xs"
      />,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('444px');
  });
  test('Small modal', () => {
    render(
      <Modal
        variant={'dialog'}
        title={'dialog title'}
        body={'hola'}
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="small"
      />,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('600px');
  });
  test('Medium modal', () => {
    render(
      <Modal
        variant={'dialog'}
        title={'dialog title'}
        body={'hola'}
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="medium"
      />,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('900px');
  });
  test('Large modal', () => {
    render(
      <Modal
        variant={'dialog'}
        title={'dialaasasog title'}
        body={'hola'}
        actions={[<Button children="Ok" />, <Button children="Cancel" />]}
        open
        size="large"
      />,
    );
    const modal = screen.getByRole('dialog');
    expect(window.getComputedStyle(modal).width).toBe('1200px');
  });
});
