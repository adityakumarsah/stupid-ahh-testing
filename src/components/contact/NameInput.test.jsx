import { render, screen } from "@testing-library/react";
import NameInput from "./NameInput";

test("renders name input", () => {
  render(<NameInput />);
  expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
});