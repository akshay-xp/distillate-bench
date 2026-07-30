import type { ComparisonRow } from "./compare.js";

function capacityLabel(n: number): string {
  if (n >= 1_000_000) return `${String(n / 1_000_000)}M`;
  if (n >= 1_000) return `${String(n / 1_000)}k`;
  return String(n);
}

export function spaceAccuracyTable(rows: ComparisonRow[]): string {
  const header =
    "| Structure | Capacity | bits/key | measured FPR | Notes |\n" +
    "| --- | --- | --- | --- | --- |";
  const body = rows.map((r) => {
    const notes = r.standalone ? "no incumbent equivalent" : "";
    return `| ${r.name} | ${capacityLabel(r.n)} | ${r.bitsPerKey.toFixed(2)} | ${(r.measuredFpr * 100).toFixed(2)}% | ${notes} |`;
  });
  return [header, ...body].join("\n");
}

function ops(v: number): string {
  return v >= 1_000_000
    ? `${(v / 1_000_000).toFixed(2)} M ops/s`
    : `${(v / 1_000).toFixed(0)} k ops/s`;
}

export function throughputTable(opsByLabel: Map<string, number>): string {
  const header =
    "| Operation | Throughput |\n| --- | --- |";
  const body = [...opsByLabel].map(
    ([label, v]) => `| ${label} | ${ops(v)} |`,
  );
  return [header, ...body].join("\n");
}
