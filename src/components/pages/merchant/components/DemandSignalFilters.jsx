import React from "react";

export default function DemandSignalFilters({
  query,
  setQuery,
  minScore,
  setMinScore,
  timeHorizon,
  setTimeHorizon,
  onlyHasPrice,
  setOnlyHasPrice,
}) {
  return (
    <div className="w-full rounded-2xl border bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Search</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="feature text / tag..."
            className="w-full rounded-xl border px-3 py-2 outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Min score</label>
          <input
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
            placeholder="e.g. 20"
            className="w-full rounded-xl border px-3 py-2 outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Time horizon</label>
          <select
            value={timeHorizon}
            onChange={(e) => setTimeHorizon(e.target.value)}
            className="w-full rounded-xl border px-3 py-2 outline-none"
          >
            <option value="">All</option>
            <option value="now">now</option>
            <option value="soon">soon</option>
            <option value="later">later</option>
          </select>
        </div>

        <div className="flex items-end gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={onlyHasPrice}
              onChange={(e) => setOnlyHasPrice(e.target.checked)}
            />
            Only with price range
          </label>
        </div>
      </div>
    </div>
  );
}
