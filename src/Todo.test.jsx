import { render, screen, fireEvent } from "@testing-library/react";
import Todo from "./Todo";

test("adds an item to the todo list", () => {
  render(<Todo />);
  const input = screen.getByPlaceholderText("Add todo");
  const button = screen.getByText("Add");
  fireEvent.change(input, { target: { value: "Buy milk" } });
  fireEvent.click(button);
  expect(screen.getByText("Buy milk")).toBeInTheDocument();
});