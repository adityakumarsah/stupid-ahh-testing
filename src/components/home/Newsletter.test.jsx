import { render, screen } from "@testing-library/react";
import Newsletter from "./NewsLetter";

test("renders newsletter text", () => {
  render(<Newsletter />);
  expect(screen.getByText(/subscribe/i)).toBeInTheDocument();
});