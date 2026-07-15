export async function POST(request) {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, message: "Please fill in your name, email, and message." },
      { status: 400 }
    );
  }

  return Response.json({
    ok: true,
    message: "Thanks, Shruti will get back to you soon.",
    saved: {
      name,
      email,
      message,
      receivedAt: new Date().toISOString()
    }
  });
}
