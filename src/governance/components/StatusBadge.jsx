export default function StatusBadge({ status }) {
  const styles = {
    AUTO: "bg-green-600",
    FLAGGED: "bg-amber-500",
    OVERRIDDEN: "bg-red-600",
  };

  return (
    <span
      className={`px-2 py-1 rounded text-white text-xs font-semibold ${
        styles[status] || "bg-slate-400"
      }`}
    >
      {status}
    </span>
  );
}
