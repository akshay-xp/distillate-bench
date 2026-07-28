import { BloomFilter as BloomFiltersBloom } from "bloom-filters";
import { BloomFilter } from "distillate/bloom";

export const TARGET_FPR = 0.01;

export interface BuiltFilter {
  has(key: string): boolean;
  bitsPerKey: number;
}

export interface Adapter {
  name: string;
  build(keys: readonly string[]): BuiltFilter;
}

export const distillateBloomAdapter: Adapter = {
  name: "distillate/bloom",
  build(keys) {
    const f = BloomFilter.create(keys.length, TARGET_FPR);
    for (const key of keys) f.add(key);
    return { has: (key) => f.has(key), bitsPerKey: f.bitsPerKey };
  },
};

export const bloomFiltersAdapter: Adapter = {
  name: "bloom-filters",
  build(keys) {
    const f = BloomFiltersBloom.create(keys.length, TARGET_FPR);
    for (const key of keys) f.add(key);
    return { has: (key) => f.has(key), bitsPerKey: f.size / keys.length };
  },
};
