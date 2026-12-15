import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MILA dashboard', () => {
  render(<App />);
  const brand = screen.getAllByText(/MILA/i);
  expect(brand.length).toBeGreaterThan(0);
});
