import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App', () => {
    it('renders without crashing', () => {
        // Note: This test might fail if App has complex providers/contexts not mocked here.
        // For a simple portfolio, it should likely pass or require minimal mocking.
        const { container } = render(<App />);
        expect(container).toBeInTheDocument();
    });
});
