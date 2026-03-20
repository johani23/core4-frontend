export default function Overview() {
  const kpis = [
    { label: "Decisions Today", value: 124 },
    { label: "High-Risk Decisions", value: 7 },
    { label: "Human Overrides", value: 3 },
    { label: "AI Drift Status", value: "Stable" },
  ];

  return (
    <section>
      <h2 className="text-base font-semibold mb-4">
        System Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white border rounded-lg p-4"
          >
            <div className="text-xs text-slate-500">
              {kpi.label}
            </div>
            <div className="text-xl font-semibold mt-1">
              {kpi.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
