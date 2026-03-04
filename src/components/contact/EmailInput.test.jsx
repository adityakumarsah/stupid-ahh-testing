import { render, screen } from "@testing-library/react";
import EmailInput from "./EmailInput";

test("renders email input", () => {
  render(<EmailInput />);
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
});