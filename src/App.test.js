import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the student profile", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: /phạm tú/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /my friends/i })).toBeInTheDocument();
});
