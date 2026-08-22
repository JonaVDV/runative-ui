import { expect, test } from "vite-plus/test";
import * as ui from "../src/lib/index.js";

// ponytail: barrel smoke test — catches a component dropped from the public API.
test("exports its public components", () => {
  expect(Object.keys(ui)).toContain("Probe");
});
