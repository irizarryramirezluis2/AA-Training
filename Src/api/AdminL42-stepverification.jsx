import React from "react";

export default function AdminL42FAVerification({ onCancel }) {
  return (
    <div
      role="alert"
      style={{
        padding: "30px",
        backgroundColor: "#1e293b",
        borderRadius: "8px",
        border: "1px solid #dc2626",
        maxWidth: "440px",
        margin: "40px auto",
        color: "#f8fafc"
      }}
    >
      <h2 style={{ marginTop: 0, fontSize: "1.25rem" }}>
        Admin L4 verification unavailable
      </h2>

      <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
        Administrator step-up verification has been disabled because the
        previous version used a publicly visible verification code.
      </p>

      <p style={{ color: "#fca5a5", lineHeight: 1.6 }}>
        Access to protected Admin L4 logs must remain blocked until a
        server-verified MFA workflow is configured.
      </p>

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: "10px 16px",
            backgroundColor: "#475569",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>
      )}
    </div>
  );
}