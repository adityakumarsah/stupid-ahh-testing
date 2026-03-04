import { render, screen, waitFor } from "@testing-library/react";
import Stats from "./Stats";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        { id: 1, title: "Test Post 1" },
        { id: 2, title: "Test Post 2" }
      ])
  })
);

test("renders fetched posts", async () => {
  render(<Stats />);
  await waitFor(() => {
    expect(screen.getByText(/test post 1/i)).toBeInTheDocument();
  });
});