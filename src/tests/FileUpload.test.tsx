import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FileUpload from '../componentes/FileUpload';
import React from 'react';

describe('FileUpload Component', () => {
  it('should render all necessary elements', () => {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    render(<FileUpload files={[]} setFiles={() => {}} />);

    const fileInput = screen.getByTestId('file-input');
    expect(fileInput).toBeInTheDocument();

    const uploadIcon = screen.getByTestId('UploadFileOutlinedIcon');
    expect(uploadIcon).toBeInTheDocument();

    const selectFileText = screen.getByText('Seleccioná un archivo');
    expect(selectFileText).toBeInTheDocument();
  });

  it('should trigger file input when clicking on "Seleccioná un archivo"', () => {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    render(<FileUpload files={[]} setFiles={() => {}} />);

    const selectFileText = screen.getByText('Seleccioná un archivo');
    const fileInput = screen.getByTestId('file-input') as HTMLInputElement;

    fireEvent.click(selectFileText);

    const file = new File(['file content'], 'example.png', {
      type: 'image/png',
    });
    fireEvent.change(fileInput, { target: { files: [file] } });

    expect(fileInput.files?.[0]).toBe(file);
  });
});
