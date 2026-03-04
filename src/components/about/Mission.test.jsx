import { render, screen } from "@testing-library/react";
import Mission from "./Mission";

test("renders mission text", () => {
  render(<Mission />);
  expect(screen.getByText(/mission/i)).toBeInTheDocument();
});