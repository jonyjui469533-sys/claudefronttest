import { render, screen } from '@testing-library/react';
import { TimelineNav } from './TimelineNav';

const items = [
  { id: 'narodnaya-volya', label: 'Народная воля', years: '1879–1887' },
  { id: 'lenin', label: 'Ленин', years: '1903–1924' },
  { id: 'stalin', label: 'Сталин', years: '1924–1953' },
] as const;

describe('TimelineNav', () => {
  it('marks the active era link with aria-current', () => {
    render(<TimelineNav items={items} activeId="lenin" />);

    expect(screen.getByRole('link', { name: /ленин/i })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });
});
