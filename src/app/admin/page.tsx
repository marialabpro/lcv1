"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Credentials are checked client-side with hardcoded values.
  // For real security, move this to a server action with a session cookie.
  const ADMIN_ID = "admin";
  const ADMIN_PASS = "lc@admin2024";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500)); // small delay for UX
    if (id === ADMIN_ID && password === ADMIN_PASS) {
      // Set a session cookie via API route
      await fetch("/api/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password }),
      });
      router.push("/admin/dashboard");
    } else {
      setError("Invalid ID or password.");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            data-testid="link-logo"
            href="/"
            className="flex items-center justify-center mb-6"
          >
            <img
              src="/assets/img_2131506082.svg"
              alt="LendingClub"
              className="h-8"
            />
          </Link>
          <h1 className="text-2xl font-extrabold text-[#113B5E] mb-1">
            Admin Portal
          </h1>
          <p className="text-gray-500 text-sm">
            Sign in to view submitted verifications
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#113B5E] mb-1.5 uppercase tracking-wide">
                Admin ID
              </label>
              <input
                type="text"
                required
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Enter admin ID"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#113B5E] mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 font-bold text-sm text-white rounded-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ backgroundColor: "rgb(17, 59, 94)" }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <Link
              href="/"
              className="text-sm text-[#0077B3] font-semibold hover:underline"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
