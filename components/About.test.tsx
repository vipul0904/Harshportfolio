import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import About from './About';

describe('About Component', () => {
    it('renders the "About Me" heading', () => {
        render(<About />);
        const heading = screen.getByText(/About/i);
        expect(heading).toBeInTheDocument();
    });
});
