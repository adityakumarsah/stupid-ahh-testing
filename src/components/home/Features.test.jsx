import { render, screen } from "@testing-library/react";
import Features from "./Features";

test("renders features text", () => {
  render(<Features />);
  expect(screen.getByText(/platform features/i)).toBeInTheDocument();
});