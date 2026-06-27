
export async function POST(req) {
  const { message } = await req.json();

  let reply = "Try Nebula Hoodie ✨";

  if (message.toLowerCase().includes("watch")) {
    reply = "Galaxy Watch is best 🚀";
  }

  return Response.json({ reply });
}
