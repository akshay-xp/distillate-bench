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

export interface ResultsOptions {
  banner: string;
  version: string;
  date: string;
  targetFpr: number;
  throughputCapacity: number;
  spaceTable: string;
  throughputTable: string;
}

export function renderResults(opts: ResultsOptions): string {
  return [
    "# distillate-bench results",
    "",
    `- Machine: ${opts.banner}`,
    `- Package: distillate@${opts.version}`,
    `- Date: ${opts.date}`,
    "",
    `All filters are configured at the same target FPR (${String(opts.targetFpr * 100)}%) and measured by identical code.`,
    "",
    "## Space and accuracy",
    "",
    opts.spaceTable,
    "",
    `## Throughput (n = ${capacityLabel(opts.throughputCapacity)})`,
    "",
    opts.throughputTable,
    "",
  ].join("\n");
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
