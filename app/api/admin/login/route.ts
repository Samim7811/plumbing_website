import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

export async function POST(request: Request) {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || !secret || secret.length < 32) {
    return NextResponse.json({ error: "Admin access is not configured." }, { status: 503 });
  }
  const body = await request.json().catch(() => ({}));
  const supplied = typeof body.password === "string" ? body.password : "";
  const expectedBuffer = Buffer.from(password);
  const suppliedBuffer = Buffer.from(supplied);
  const valid = expectedBuffer.length === suppliedBuffer.length && timingSafeEqual(expectedBuffer, suppliedBuffer);
  if (!valid) return NextResponse.json({ error: "Incorrect password." }, { status: 401 });

  const expires = String(Date.now() + 8 * 60 * 60 * 1000);
  const value = `${expires}.${sign(expires, secret)}`;
  const response = NextResponse.json({ ok: true });
  response.cookies.set("af_admin", value, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: 8 * 60 * 60,
  });
  return response;
}
