import React from "react";

export default function Field({
  label,
  required,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
  inputMode,
  autoComplete,
}) {
  const base =
    "w-full rounded-xl border bg-white px-4 py-4 text-lg outline-none transition";
  const ok = "border-slate-300 focus:border-slate-400";
  const bad = "border-red-500 focus:border-red-500";

  return (
    <div className="space-y-2">
      <div className="text-lg font-semibold text-slate-800">
        {label} {required ? <span className="text-red-500">*</span> : null}
      </div>
      <input
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${base} ${error ? bad : ok}`}
      />
      {error ? <div className="text-red-500 text-base">{error}</div> : null}
    </div>
  );
}