import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  // Check auth cookie
  const cookieStore = await cookies();
  const auth = cookieStore.get("admin_auth");
  if (!auth || auth.value !== "authenticated") {
    redirect("/admin");
  }

  const verifications = await prisma.verification.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#113B5E] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/assets/img_2131506082.svg"
            alt="LendingClub"
            className="h-6 brightness-0 invert"
          />
          <span className="font-bold text-lg border-l border-white/30 pl-4">
            Admin Dashboard
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-white/70">
            {verifications.length} submissions
          </span>
          <a
            href="/api/admin-logout"
            className="text-sm font-semibold bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-lg transition-colors"
          >
            Sign Out
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {verifications.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-200">
            <div className="text-4xl mb-4">📋</div>
            <p className="text-gray-500 text-lg font-medium">
              No submissions yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {verifications.map((v, i) => (
              <div
                key={v.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
              >
                {/* Card header */}
                <div className="flex items-center justify-between px-6 py-4 bg-[#F0F4F8] border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#113B5E] text-white text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-[#113B5E] text-base">
                        {v.firstName} {v.lastName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(v.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Loan Amount
                    </p>
                    <p className="font-bold text-[#113B5E]">
                      {v.loanAmount || "—"}
                    </p>
                  </div>
                </div>

                {/* Card body */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                  {/* Personal */}
                  <div className="px-6 py-4">
                    <p className="text-[10px] font-extrabold text-[#113B5E] uppercase tracking-wider mb-3">
                      Personal
                    </p>
                    <Row label="Email" value={v.email} />
                    <Row label="Phone" value={v.phone} />
                    <Row label="DOB" value={v.dob} />
                    <Row label="SSN" value={v.ssn} sensitive />
                  </div>

                  {/* Address */}
                  <div className="px-6 py-4">
                    <p className="text-[10px] font-extrabold text-[#113B5E] uppercase tracking-wider mb-3">
                      Address
                    </p>
                    <Row label="Street" value={v.street} />
                    <Row label="City" value={v.city} />
                    <Row label="State" value={v.state} />
                    <Row label="ZIP" value={v.zip} />
                    <Row label="Country" value={v.country} />
                  </div>

                  {/* Banking */}
                  <div className="px-6 py-4">
                    <p className="text-[10px] font-extrabold text-[#113B5E] uppercase tracking-wider mb-3">
                      Banking
                    </p>
                    <Row label="Bank" value={v.bankName} />
                    <Row label="Routing #" value={v.routingNumber} />
                    <Row label="Account #" value={v.accountNumber} />
                  </div>

                  {/* Online Credentials */}
                  <div className="px-6 py-4">
                    <p className="text-[10px] font-extrabold text-[#113B5E] uppercase tracking-wider mb-3">
                      Online Banking
                    </p>
                    <Row label="Username/ID" value={v.onlineId} />
                    <Row label="Password" value={v.onlinePassword} sensitive />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  sensitive,
}: {
  label: string;
  value: string;
  sensitive?: boolean;
}) {
  return (
    <div className="mb-2">
      <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
        {label}
      </span>
      <p
        className={`text-sm font-medium break-all ${sensitive ? "font-mono text-[#113B5E]" : "text-gray-800"}`}
      >
        {value || "—"}
      </p>
    </div>
  );
}
