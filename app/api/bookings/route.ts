import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const required = ["name", "email", "phone", "address", "city", "region", "service"] as const;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    for (const field of required) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return NextResponse.json({ error: `Please provide your ${field}.` }, { status: 400 });
      }
    }
    const email = String(body.email).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      return NextResponse.json({ error: "Booking storage is not configured yet. Please contact the website administrator." }, { status: 503 });
    }

    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from("plumbing_bookings").insert({
      customer_name: String(body.name).trim(),
      email,
      phone: String(body.phone).trim(),
      street_address: String(body.address).trim(),
      city: String(body.city).trim(),
      region_postal: String(body.region).trim(),
      service: String(body.service).trim(),
      message: typeof body.message === "string" ? body.message.trim().slice(0, 3000) : "",
      status: "new",
    });
    if (error) {
      console.error("Supabase booking insert failed:", error.message);
      return NextResponse.json({ error: "We could not save your request. Please try again shortly." }, { status: 500 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please check the form and try again." }, { status: 400 });
  }
}
