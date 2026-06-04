import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the chronology and the reflective ending', () => {
    render(<App />);

    expect(screen.getByText(/от заговора к партии/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /итог хроники/i })).toBeInTheDocument();
    expect(screen.getByText(/изменение самой логики власти/i)).toBeInTheDocument();
  });
});
