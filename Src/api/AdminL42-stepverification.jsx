import React from "react";

export default function AdminL42FAVerification({ onCancel }) {
  return (
    <div
      role="alert"
      className="p-8 rounded-xl max-w-md mx-auto my-10"
      style={{
        backgroundColor: "#1e293b",
        border: "1px solid #dc2626",
        color: "#f8fafc",
      }}
    >
      <h2 className="text-xl font-bold mb-4">
        Admin L4 verification unavailable
      </h2>

      <p className="text-sm leading-relaxed text-slate-300">
        The previous fixed verification code is disabled because it
        was exposed in the client bundle.
      </p>

      <p className="text-sm leading-relaxed text-red-300 mt-4">
        Protected administrator logs stay locked until server-verified
        multi-factor authentication is active.
      </p>

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="mt-6 px-5 py-3 rounded-lg bg-slate-600 hover:bg-slate-500"
        >
          Cancel
        </button>
      )}
    </div>
  );
}