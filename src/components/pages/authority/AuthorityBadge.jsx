import { useAuthority } from "./AuthorityContext";

export default function AuthorityBadge() {
  const { authority } = useAuthority();

  return (
    <div className="fixed top-4 right-4 z-50">
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${
          authority.enabled
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
        }`}
        title="Actions are logged and auditable"
      >
        🛡 Authority Mode:{" "}
        {authority.enabled ? authority.role : "DISABLED"}
      </span>
    </div>
  );
}
