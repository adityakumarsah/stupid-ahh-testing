import { render, screen } from "@testing-library/react";
import Hero from "./Hero";

test("renders welcome text", () => {
  render(<Hero />);
  expect(screen.getByText(/welcome/i)).toBeInTheDocument();
});