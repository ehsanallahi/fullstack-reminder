export async function POST(req) {
  try {
    const body = await req.json();
    const client = await clientPromise;
    const db = client.db("reminder_app");

    const result = await db.collection("reminders").insertOne({
      text: body.text,
      time: body.time,
      createdAt: new Date(),
    });

    // ✅ Make sure we return proper JSON
    return Response.json({ insertedId: result.insertedId });
  } catch (error) {
    console.error("POST /reminders error:", error);
    return new Response(JSON.stringify({ error: "Failed to add reminder" }), {
      status: 500,
    });
  }
}
