import { render, screen } from "@testing-library/react";
import AboutIntro from "./AboutIntro";

test("renders about heading", () => {
  render(<AboutIntro />);
  expect(screen.getByText(/about us/i)).toBeInTheDocument();
});