import React from "react";
import { it, expect, afterEach } from "vitest";
import { render, cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { Simulator } from "../../src/components/Simulator";
import { Explorer } from "../../src/components/Explorer";
import { Crossing } from "../../src/components/Assembly";
import { Inquiry } from "../../src/components/Inquiry";
afterEach(cleanup);
it("shows the checked draft without issuing a replacement", () => {
  render(<Simulator />);
  fireEvent.click(screen.getByRole("radio", { name: "Review" }));
  expect(screen.getByText(/Verified · Human approval required/, { selector: "strong" })).toBeTruthy();
  expect(screen.getByLabelText("Next step").hasAttribute("disabled")).toBe(true);
});
it("exposes exclusive architecture choices", () => {
  render(<Explorer />);
  const memory = screen.getByRole("radio", { name: "Memory" });
  fireEvent.click(memory);
  expect(screen.getByText(/Keeps relevant facts/)).toBeTruthy();
  expect(screen.getAllByRole("radio", { checked: true })).toEqual([memory]);
});
it("toggles an illustration annotation and supports Escape", () => {
  render(<Crossing />);
  const button = screen.getByRole("button", { name: "Request" });
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(button, { key: "Escape" });
  expect(button.getAttribute("aria-expanded")).toBe("false");
});
it("accepts a preselected service and focuses the first error", async () => {
  HTMLElement.prototype.scrollIntoView = () => {};
  render(<Inquiry category="Workflow automation" />);
  expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe("Workflow automation");
  fireEvent.click(screen.getByText("Preview inquiry"));
  expect(screen.getAllByRole("alert")).toHaveLength(3);
  await waitFor(() => expect(document.activeElement?.id).toBe("description"));
});
it("rejects unknown service parameters", () => {
  render(<Inquiry category="unlisted" />);
  expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe("");
});
