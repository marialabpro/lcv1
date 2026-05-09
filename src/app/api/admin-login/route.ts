import { NextRequest, NextResponse } from "next/server";

const ADMIN_ID = "admin";
const ADMIN_PASS = "lc@admin2024";

export async function POST(req: NextRequest) {
  const { id, password } = await req.json();

  if (id === ADMIN_ID && password === ADMIN_PASS) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set("admin_auth", "authenticated", {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
      sameSite: "lax",
    });
    return res;
  }

  return NextResponse.json({ ok: false }, { status: 401 });
}
