import React, { useState } from "react";
const ADMIN_L4_CODES = [
"A4K9M2P",
"R8T2X9LQ",
"M3N7V5Z",
"Q6W2Y8HR",
"Z9B4C7K",
];
const USED_CODES_STORAGE_KEY = "admin_l4_used_codes_v1";
function readUsedCodes() {
try {
const raw = window.localStorage.getItem(USED_CODES_STORAGE_KEY);
const parsed = raw ? JSON.parse(raw) : [];
return Array.isArray(parsed) ? parsed : [];
} catch {
return [];
}
}
function saveUsedCodes(codes) {
try {
window.localStorage.setItem(USED_CODES_STORAGE_KEY, JSON.stringify(codes));
} catch {
return;
}
}
export default function AdminL42FAVerification({ onVerified, onCancel }) {
const [codeInput, setCodeInput] = useState("");
const [error, setError] = useState("");
const [usedCodes, setUsedCodes] = useState(() => readUsedCodes());
const handleSubmit = (event) => {
event.preventDefault();
const normalized = codeInput.trim().toUpperCase();
if (!/^[A-Z0-9]{6,8}$/.test(normalized)) {
  setError("Enter a 6 to 8 character alphanumeric code.");
  return;
}

if (!ADMIN_L4_CODES.includes(normalized)) {
  setError("Invalid Admin L4 code.");
  return;
}

if (usedCodes.includes(normalized)) {
  setError("This code has already been used.");
  return;
}

const updatedUsedCodes = [...usedCodes, normalized];
setUsedCodes(updatedUsedCodes);
saveUsedCodes(updatedUsedCodes);
setError("");
setCodeInput("");

if (typeof onVerified === "function") {
  onVerified(normalized);
}
};
return (