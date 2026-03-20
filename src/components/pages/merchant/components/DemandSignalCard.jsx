import React, { useMemo, useState } from "react";

function Badge({ children }) {
  return (
    <span className="rounded-full border px-3 py-1 text-xs">
      {children}
    </span>
  );
}

export default function DemandSignalCard({
  item,
  onMarkViewed,
  onMarkInterested,
  onMarkNotFit,
}) {
  const [note, setNote] = useState("");

  const tags = useMemo(() => {
    const nf = item?.normalized_features;
    if (Array.isArray(nf)) return nf;
    return [];
  }, [item]);

  const priceText = useMemo(() => {
    const t = item?.target_price;
    const m = item?.max_price;
    if (t == null && m == null) return "—";
    if (t != null && m != null) return `${t} → ${m}`;
    if (t != null) return `${t}`;
    return `${m}`;
  }, [item]);

  return (
    <div className="w-full rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-sm text-gray-500">
            Intention #{item.market_intention_id} • Log #{item.log_id}
          </div>

          <h3 className="mt-1 truncate text-lg font-semibold">
            {item.feature_text || "Untitled demand"}
          </h3>

          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>Score: {item.signal_score ?? 0}</Badge>
            <Badge>Time: {item.time_horizon || "—"}</Badge>
            <Badge>Qty: {item.quantity_interest ?? 1}</Badge>
            <Badge>Price: {priceText}</Badge>
          </div>

          {/* TAGS */}
          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((t, idx) => (
                <span
                  key={`${t}-${idx}`}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* WHY QUALIFIED */}
          {item.qualification_reason && (
            <div className="mt-3 rounded-xl bg-gray-50 p-3 text-sm text-gray-700">
              <div className="font-medium">Why qualified</div>
              <div className="mt-1">
                {item.qualification_reason}
              </div>
            </div>
          )}

          {/* 🔥 LIVE DCT INDICATOR */}
          {item.dct_status === "confirmed" && (
            <div className="mt-3 text-xs font-semibold text-purple-600">
              📦 Live DCT Campaign
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => onMarkViewed?.(item)}
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
          >
            👀 Viewed
          </button>
          <button
            onClick={() =>
              onMarkInterested?.(item, note)
            }
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
          >
            👍 Interested
          </button>
          <button
            onClick={() =>
              onMarkNotFit?.(item, note)
            }
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
          >
            ❌ Not fit
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <label className="text-sm font-medium">
          Internal note (optional)
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="min-h-[80px] w-full rounded-xl border px-3 py-2 outline-none"
          placeholder="e.g. We can supply within 48h..."
        />
      </div>
    </div>
  );
}
