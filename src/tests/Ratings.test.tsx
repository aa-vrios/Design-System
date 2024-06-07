import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Ratings from '../componentes/Rating';

describe('Ratings', () => {
  it('renders correctly', () => {
    render(<Ratings />);

    expect(screen.getByLabelText('1 Star')).toBeInTheDocument();
  });

  it('renders with default value', () => {
    render(<Ratings defaultValue={2} />);

    const ratingElement = screen.getByLabelText('2 Stars');
    expect(ratingElement).toBeChecked();
  });

  it('calls onChange when a rating is selected', () => {
    const handleChange = jest.fn();
    render(<Ratings onChange={handleChange} />);

    const ratingElement = screen.getByLabelText('3 Stars');
    fireEvent.click(ratingElement);

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(expect.anything(), 3);
  });

  it('displays the correct rating value after a change', () => {
    let value = 2;
    const handleChange = jest.fn((event, newValue) => {
      value = newValue;
    });

    const { rerender } = render(
      <Ratings value={value} onChange={handleChange} />,
    );

    const ratingElement = screen.getByLabelText('4 Stars');
    fireEvent.click(ratingElement);

    rerender(<Ratings value={value} onChange={handleChange} />);

    const updatedRatingElement = screen.getByLabelText('4 Stars');
    expect(updatedRatingElement).toBeChecked();
  });
});
