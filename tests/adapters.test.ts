import { expect, test } from "vitest";

import { distillateBloomAdapter } from "../src/adapters.js";
import { hitMissPools } from "../src/harness.js";

test("distillate/bloom adapter builds at the target FPR", () => {
  expect(distillateBloomAdapter.name).toBe("distillate/bloom");
  const f = distillateBloomAdapter.build(hitMissPools(1000).hit);
  expect(f.has("0:0")).toBe(true);
  expect(f.bitsPerKey).toBeGreaterThan(9);
  expect(f.bitsPerKey).toBeLessThan(10);
});
