export default function AuthorityActionPanel() {
  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="text-sm font-semibold mb-3">
        Human Decision
      </h3>

      <p className="text-xs text-slate-500 mb-4">
        Any action taken here is logged and auditable.
      </p>

      <div className="flex gap-2">
        <button className="px-3 py-2 text-sm rounded bg-green-600 text-white hover:bg-green-700">
          Approve Anyway
        </button>

        <button className="px-3 py-2 text-sm rounded bg-red-600 text-white hover:bg-red-700">
          Reject Anyway
        </button>

        <button className="px-3 py-2 text-sm rounded bg-slate-600 text-white hover:bg-slate-700">
          Escalate
        </button>
      </div>
    </div>
  );
}
