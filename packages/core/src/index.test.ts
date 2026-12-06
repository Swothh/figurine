import { expect, test } from "vitest";
import * as core from "./index";

test("core entry point loads", () => {
  expect(core).toBeDefined();
});
