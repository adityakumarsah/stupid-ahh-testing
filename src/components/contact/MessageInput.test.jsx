import { render, screen } from "@testing-library/react";
import MessageInput from "./MessageInput";

test("renders message textarea", () => {
  render(<MessageInput />);
  expect(screen.getByPlaceholderText(/message/i)).toBeInTheDocument();
});