"use client";

import type { ReactNode } from "react";

export const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function NumberField({
  label,
  value,
  onChange,
  suffix,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  hint?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium text-gray-800">{label}</span>
      <div className="relative">
        <input
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={value || ""}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 pr-11 text-base outline-none transition focus:border-black focus:ring-1 focus:ring-black"
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
            {suffix}
          </span>
        ) : null}
      </div>
      {hint ? <span className="mt-1 block text-xs leading-5 text-gray-500">{hint}</span> : null}
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium text-gray-800">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base outline-none transition focus:border-black focus:ring-1 focus:ring-black"
      >
        {children}
      </select>
    </label>
  );
}

export function Metric({
  label,
  value,
  note,
  dark = false,
}: {
  label: string;
  value: string;
  note?: string;
  dark?: boolean;
}) {
  return (
    <div className={dark ? "min-w-0 rounded-xl border border-gray-700 p-4" : "min-w-0 rounded-xl border p-4"}>
      <p className={dark ? "text-sm text-gray-400" : "text-sm text-gray-500"}>{label}</p>
      <p className="mt-1 break-words text-xl font-bold sm:text-2xl">{value}</p>
      {note ? (
        <p className={dark ? "mt-2 text-xs leading-5 text-gray-400" : "mt-2 text-xs leading-5 text-gray-500"}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

export function ToolHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mt-7 max-w-3xl">
      <p className="text-sm font-semibold text-gray-500">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">{description}</p>
    </header>
  );
}
