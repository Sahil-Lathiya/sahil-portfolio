import { render, screen } from '@testing-library/react';
import App from './App';


beforeAll(() => {
  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  HTMLCanvasElement.prototype.getContext = () => ({
    beginPath() {},
    clearRect() {},
    fill() {},
    lineTo() {},
    moveTo() {},
    stroke() {},
    arc() {},
  });
  global.requestAnimationFrame = () => 1;
  global.cancelAnimationFrame = () => {};
});


test('shows the recruiter-focused introduction and current experience', () => {
  render(<App />);

  expect(screen.getByText(/I turn/i)).toBeInTheDocument();
  expect(screen.getByText(/Data Analyst Intern \/ MSc Industry Project/i)).toBeInTheDocument();
  expect(
    screen.getAllByText(/available for full-time work from 13 September 2026/i).length
  ).toBeGreaterThan(0);
});
