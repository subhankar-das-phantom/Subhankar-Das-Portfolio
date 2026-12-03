export interface BenchmarkRow {
  metric: string;
  beforeOrBaseline: string;
  afterOrMeasured: string;
  delta?: string;
  notes?: string;
}

export function BenchmarkTable({
  caption,
  measurementContext,
  headers = ["Metric", "Before / Baseline", "Measured", "Outcome"],
  rows,
}: {
  caption: string;
  measurementContext: string;
  headers?: [string, string, string, string];
  rows: BenchmarkRow[];
}) {
  return (
    <figure className="my-8 border border-rule-strong rounded-[4px] bg-surface overflow-hidden shadow-paper">
      <div className="px-4 py-3 border-b border-rule flex flex-wrap items-center justify-between gap-2 bg-surface-muted/50">
        <figcaption className="text-xs font-semibold text-ink">
          {caption}
        </figcaption>
        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[3px] border border-rule bg-canvas text-accent font-medium">
          {measurementContext}
        </span>
      </div>
      <div className="overflow-x-auto max-w-full">
        <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
          <thead>
            <tr className="border-b border-rule font-mono text-[11px] uppercase tracking-wider text-ink-subtle bg-canvas/50">
              <th className="py-2.5 px-4 font-medium">{headers[0]}</th>
              <th className="py-2.5 px-4 font-medium">{headers[1]}</th>
              <th className="py-2.5 px-4 font-medium">{headers[2]}</th>
              <th className="py-2.5 px-4 font-medium">{headers[3]}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {rows.map((row) => (
              <tr key={row.metric} className="hover:bg-surface-muted/35 transition-colors">
                <td className="py-2.5 px-4 font-medium text-ink">
                  <div>{row.metric}</div>
                  {row.notes && (
                    <div className="text-[11px] font-mono text-ink-subtle font-normal mt-0.5">
                      {row.notes}
                    </div>
                  )}
                </td>
                <td className="py-2.5 px-4 font-mono text-ink-muted whitespace-nowrap">
                  {row.beforeOrBaseline}
                </td>
                <td className="py-2.5 px-4 font-mono font-semibold text-ink whitespace-nowrap">
                  {row.afterOrMeasured}
                </td>
                <td className="py-2.5 px-4 font-mono font-medium text-brand whitespace-nowrap">
                  {row.delta ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
