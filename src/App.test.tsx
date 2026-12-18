import { render, screen } from '@testing-library/react';
import React from 'react';
import { expect, test } from 'vitest';

import App from './App';

test('renders without crashing', async () => {
  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Quantas aulas posso faltar?' })).toBeInTheDocument();
});
