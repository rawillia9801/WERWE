import { NextResponse } from "next/server";

const unlockCookieName = "cherolee_visit_unlocked";
const visitPassword = "Today2020";

export async function POST(request: Request) {
  let password = "";
  const isHttps = new URL(request.url).protocol === "https:";

  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "Password is required." }, { status: 400 });
  }

  if (password !== visitPassword) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(unlockCookieName, "1", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: isHttps,
  });

  return response;
}
