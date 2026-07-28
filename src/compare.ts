import { adapters, TARGET_FPR } from "./adapters.js";
import { hitMissPools, measureFpr } from "./harness.js";

export const MISS = 1_000_000;
export const FUSE8_FPR = 2 ** -8;
export const FUSE16_FPR = 2 ** -16;

export interface ComparisonRow {
  name: string;
  n: number;
  targetFpr: number;
  measuredFpr: number;
  bitsPerKey: number;
  standalone: boolean;
}

export function classicBloomRows(capacities: number[]): ComparisonRow[] {
  const miss = hitMissPools(MISS).miss;
  const rows: ComparisonRow[] = [];
  for (const n of capacities) {
    const hit = hitMissPools(n).hit;
    for (const adapter of adapters) {
      const f = adapter.build(hit);
      rows.push({
        name: adapter.name,
        n,
        targetFpr: TARGET_FPR,
        measuredFpr: measureFpr(f, miss),
        bitsPerKey: f.bitsPerKey,
        standalone: false,
      });
    }
  }
  return rows;
}
