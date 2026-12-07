import "@testing-library/jest-dom/vitest";
import { newsAnchorFemale } from "@figurine/parts";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Character } from "./index";

// Deliberately no registerDefaultParts() here: importing Character must be enough. In Next.js the
// server, server rendering and the browser each load Character separately, and each needs the parts.
afterEach(cleanup);

test("Character draws the default parts without registering them first", () => {
  render(<Character spec={newsAnchorFemale} title="Anchor" />);
  const svg = screen.getByRole("img", { name: "Anchor" });
  expect(svg.querySelectorAll("path").length).toBeGreaterThan(20);
});
