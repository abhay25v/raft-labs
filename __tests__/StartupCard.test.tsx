import { render, screen } from '@testing-library/react';
import StartupCard from '../components/StartupCard';
import { Startup } from '../types/startup';

const mock: Startup = {
  name: 'TestCo',
  slug: 'testco',
  logo: '',
  sector: 'Testing',
  funding: 10,
  hq: 'Remote',
  website: 'https://example.com',
  description: 'A test startup.',
  tags: ['mock'],
  founded: 2024
};

test('renders startup name and funding', () => {
  render(<StartupCard startup={mock} />);
  expect(screen.getByText('TestCo')).toBeInTheDocument();
  expect(screen.getByText('$10M funding')).toBeInTheDocument();
});
