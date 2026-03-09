import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-zinc-400">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-lg
          text-zinc-100 placeholder-zinc-500
          focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500
          transition-all duration-200
          ${error ? "border-red-500" : ""}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
