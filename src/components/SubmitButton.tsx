"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="font-bold px-14 py-3 text-sm transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70 flex items-center justify-center min-w-[200px]"
      data-testid="btn-submit-verify"
      style={{
        backgroundColor: "rgb(17, 59, 94)",
        color: "rgb(255, 255, 255)",
        border: "1px solid rgb(17, 59, 94)",
        borderRadius: "8px",
        boxShadow: "rgba(17, 59, 94, 0.15) 0px 4px 12px",
      }}
    >
      {pending ? "Submitting..." : "Submit Verification"}
    </button>
  );
}
