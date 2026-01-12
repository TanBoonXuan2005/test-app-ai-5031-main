import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calendar from './Calendar';

test('renders calendar component and displays day and days left on date selection', () => {
  render(<Calendar />);
  
  // Find a specific date button and click it
  const dateButton = screen.getByText('15'); 
  userEvent.click(dateButton);

  // Check if the day of the week is displayed
  const dayElement = screen.getByText(/(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)/i);
  expect(dayElement).toBeInTheDocument();

  // Check if the days left until the end of the year is displayed
  const daysLeftElement = screen.getByText(/days until the end of the year/i);
  expect(daysLeftElement).toBeInTheDocument();
});