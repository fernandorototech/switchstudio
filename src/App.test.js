// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders switchstudio title', () => {
    render(<App />);
    const titleElement = screen.getByText(/switchstudio/i);
    expect(titleElement).toBeInTheDocument();
});
