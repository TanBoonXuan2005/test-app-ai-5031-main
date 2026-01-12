import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders home page', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  const navbarElement = screen.getByRole('navigation');
  expect(navbarElement).toBeInTheDocument();
});

test('renders calendar page', () => {
  render(
    <MemoryRouter initialEntries={['/calendar']}>
      <App />
    </MemoryRouter>
  );
  const calendarElement = screen.getByText(/Sunday/i);
  expect(calendarElement).toBeInTheDocument();
});