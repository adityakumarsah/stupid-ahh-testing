import { render, screen } from "@testing-library/react";
import Team from "./Team";

test("renders team text", () => {
  render(<Team />);
  expect(screen.getByText(/team/i)).toBeInTheDocument();
});