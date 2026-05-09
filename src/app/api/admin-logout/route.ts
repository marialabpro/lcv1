import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL("/admin", req.url);
  const res = NextResponse.redirect(url);
  res.cookies.set("admin_auth", "", { maxAge: 0, path: "/" });
  return res;
}
