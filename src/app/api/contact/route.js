// Plug your email/CRM service in here (Resend, Nodemailer, Google Sheets...)
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (!b.name || !/^\S+@\S+\.\S+$/.test(b.email || "") || !b.message)
    return Response.json({ ok: false }, { status: 400 });
  console.log("New enquiry:", b);
  return Response.json({ ok: true });
}
