import React from "react";

export default function Button({ children, variant = "primary", onClick, disabled }) {
  const common =
    "h-14 rounded-xl px-6 text-lg font-semibold transition active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed";
  const primary = "bg-slate-800 text-white hover:bg-slate-900";
  const ghost =
    "bg-white text-slate-800 border border-slate-300 hover:bg-slate-50";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${common} ${variant === "primary" ? primary : ghost}`}
      type="button"
    >
      {children}
    </button>
  );
}