import React from "react";
import { it, expect, afterEach } from "vitest";
import { render, cleanup, fireEvent, screen } from "@testing-library/react";
import { Simulator } from "../../src/components/Simulator";
import { Explorer, ServiceIndex } from "../../src/components/Explorer";
import { Inquiry } from "../../src/components/Inquiry";
afterEach(cleanup);
it("allows direct access to the last stage without sending a reply", () => {
  render(<Simulator />);
  fireEvent.click(screen.getByText("Review"));
  expect(screen.getByText(/Awaiting human review/)).toBeTruthy();
  expect(screen.getByLabelText("Next step").hasAttribute("disabled")).toBe(true);
});
it("presents each selected architecture layer", () => {
  render(<Explorer />);
  fireEvent.click(screen.getByRole("button", { name: /Memory/ }));
  expect(screen.getByText(/Keeps relevant facts/)).toBeTruthy();
});
it("collapses the active service", () => {
  render(<ServiceIndex />);
  const button = screen.getByRole("button", { name: /Agent harness engineering/ });
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("false");
});
it("accepts a preselected service and focuses the first error", () => {
  render(<Inquiry category="Workflow automation" />);
  expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe("Workflow automation");
  fireEvent.click(screen.getByText("Preview inquiry"));
  expect(screen.getAllByRole("alert")).toHaveLength(3);
  expect(document.activeElement?.id).toBe("name");
});
