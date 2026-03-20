import { useMemo, useState } from "react";

export default function ReferralBox({ campaignId }) {
  const [copied, setCopied] = useState(false);

  const refCode = useMemo(() => {
    return Math.random().toString(36).substring(2, 8);
  }, []);

  const referralLink =
    `${window.location.origin}/campaign/${campaignId}?ref=${refCode}`;

  function copyLink() {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  function shareWhatsApp() {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(referralLink)}`,
      "_blank"
    );
  }

  function shareTwitter() {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(referralLink)}`,
      "_blank"
    );
  }

  return (
    <div
      style={{
        border: "1px solid #eee",
        padding: 20,
        borderRadius: 12,
        marginTop: 10
      }}
    >
      <h3>Invite Friends</h3>

      <p>Share this link to unlock the price faster.</p>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <input
          value={referralLink}
          readOnly
          style={{
            flex: 1,
            minWidth: 260,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={copyLink}
          style={{
            padding: "10px 16px",
            background: "#10b981",
            color: "white",
            borderRadius: 8,
            fontWeight: "bold",
            border: "none",
            cursor: "pointer"
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>

        <button
          onClick={shareWhatsApp}
          style={{
            padding: "10px 16px",
            background: "#25D366",
            color: "white",
            borderRadius: 8,
            fontWeight: "bold",
            border: "none",
            cursor: "pointer"
          }}
        >
          WhatsApp
        </button>

        <button
          onClick={shareTwitter}
          style={{
            padding: "10px 16px",
            background: "#111827",
            color: "white",
            borderRadius: 8,
            fontWeight: "bold",
            border: "none",
            cursor: "pointer"
          }}
        >
          Twitter
        </button>
      </div>
    </div>
  );
}