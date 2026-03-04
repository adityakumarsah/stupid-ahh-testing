import { render, screen } from "@testing-library/react";
import Testimonials from "./Testimonials";

test("renders testimonials text", () => {
  render(<Testimonials />);
  expect(screen.getByText(/user testimonials/i)).toBeInTheDocument();
});