import { render } from '@testing-library/react';
import App from './App';

test('renders the Tracking by GTM app shell', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.App')).toBeInTheDocument();
});
