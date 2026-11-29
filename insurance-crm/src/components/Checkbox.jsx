import React, { useState } from "react";

export function Checkbox({ id, label, checked, onChange, disabled = false }) {
  return (
    <div className="flex items-center gap-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="
          peer h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500
          disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400
        "
      />
      <label
        htmlFor={id}
        className="
          select-none text-sm font-medium text-gray-900 cursor-pointer
          peer-disabled:cursor-not-allowed peer-disabled:text-gray-400
        "
      >
        {label}
      </label>
    </div>
  );
}
