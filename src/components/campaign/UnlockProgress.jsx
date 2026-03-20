export default function UnlockProgress({ buyers = 0, nextUnlock = 0 }) {
  if (!nextUnlock || nextUnlock <= 0) return null;

  const percent = Math.min(
    100,
    Math.round((buyers / nextUnlock) * 100)
  );

  const remaining = Math.max(0, nextUnlock - buyers);

  return (
    <div style={{ marginTop: 20 }}>
      <p style={{ fontWeight: "bold" }}>
        {buyers} / {nextUnlock} buyers
      </p>

      <div
        style={{
          width: "100%",
          height: 14,
          background: "#eee",
          borderRadius: 10,
          overflow: "hidden",
          marginTop: 6
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            background: "#10b981",
            transition: "width 0.4s ease"
          }}
        />
      </div>

      <p style={{ marginTop: 6 }}>
        {percent}% unlocked • {remaining} more buyers to unlock next price
      </p>
    </div>
  );
}