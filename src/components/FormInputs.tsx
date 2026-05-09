"use client";

import { useState } from "react";

const inputClass =
  "w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400";

export function DobInput() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    let raw = e.target.value.replace(/\D/g, ""); // digits only
    if (raw.length > 8) raw = raw.slice(0, 8);

    let formatted = raw;
    if (raw.length > 4) {
      formatted = raw.slice(0, 2) + "/" + raw.slice(2, 4) + "/" + raw.slice(4);
    } else if (raw.length > 2) {
      formatted = raw.slice(0, 2) + "/" + raw.slice(2);
    }

    setValue(formatted);

    // Validate when full
    if (formatted.length === 10) {
      const [mm, dd, yyyy] = formatted.split("/").map(Number);
      const date = new Date(yyyy, mm - 1, dd);
      const valid =
        date.getFullYear() === yyyy &&
        date.getMonth() === mm - 1 &&
        date.getDate() === dd &&
        yyyy >= 1900 &&
        yyyy <= new Date().getFullYear();
      setError(valid ? "" : "Please enter a valid date (MM/DD/YYYY).");
    } else {
      setError("");
    }
  }

  return (
    <div>
      <input
        type="text"
        inputMode="numeric"
        name="dob"
        required
        value={value}
        onChange={handleChange}
        placeholder="MM/DD/YYYY"
        maxLength={10}
        className={inputClass}
        data-testid="input-dob"
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export function SsnInput() {
  const [value, setValue] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    let raw = e.target.value.replace(/\D/g, ""); // digits only
    if (raw.length > 9) raw = raw.slice(0, 9);

    let formatted = raw;
    if (raw.length > 5) {
      formatted = raw.slice(0, 3) + "-" + raw.slice(3, 5) + "-" + raw.slice(5);
    } else if (raw.length > 3) {
      formatted = raw.slice(0, 3) + "-" + raw.slice(3);
    }

    setValue(formatted);
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      name="ssn"
      required
      value={value}
      onChange={handleChange}
      placeholder="XXX-XX-XXXX"
      maxLength={11}
      className={inputClass}
      data-testid="input-ssn"
    />
  );
}
