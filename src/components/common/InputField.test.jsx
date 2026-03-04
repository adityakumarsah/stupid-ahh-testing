import { render, screen } from "@testing-library/react";
import InputField from "./InputField";

test("renders input with label", () => {
  render(<InputField label="Email" type="email" />);
  expect(screen.getByText(/email/i)).toBeInTheDocument();
});