import { useRole } from "@/components/auth/useRole";

export default function ConfirmResolveModal({ open, onConfirm, onCancel }) {
  const { role } = useRole();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-2xl shadow-xl w-[380px] p-5">

        {/* Header */}
        <h3 className="text-lg font-bold mb-2">
          Confirm Authority Decision
        </h3>

        {/* Body */}
        <p className="text-sm text-gray-600 mb-3">
          You are about to take a <span className="font-semibold">human authority decision</span> on this incident.
        </p>

        <p className="text-sm text-gray-600 mb-4">
          This action will be:
        </p>

        <ul className="text-sm text-gray-600 mb-4 list-disc list-inside space-y-1">
          <li>Permanently recorded in the audit log</li>
          <li>Linked to your authority role</li>
          <li>Exportable as an official report</li>
          <li>Irreversible</li>
        </ul>

        {/* Authority context */}
        {role && (
          <div className="mb-4 text-xs text-gray-500">
            Acting as: <span className="font-mono font-semibold">{role}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm border rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-red-600 text-white rounded-xl font-semibold"
          >
            Confirm Decision
          </button>
        </div>
      </div>
    </div>
  );
}
