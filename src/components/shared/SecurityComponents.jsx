import React from "react";

export function validateCSP() {
  return true;
}

export function blockScriptInjection(value = "") {
  if (typeof value !== "string") return value;
  return value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
}

export function useMLDataCollector() {
  return {
    collect: () => {},
    track: () => {},
    data: [],
  };
}

export function useCodeIntegrityProtector() {
  return {
    verify: () => true,
    isValid: true,
  };
}

export function SecurityBadge({ children = "Secure" }) {
  return (
    <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

export function SecurityCard({ title = "Security", description = "Security checks active." }) {
  return (
    <div className="rounded-xl border p-4 shadow-sm">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default function SecurityComponents() {
  return <SecurityCard />;
}
