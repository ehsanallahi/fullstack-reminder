import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PUT(req, { params }) {
  const body = await req.json();
  const client = await clientPromise;
  const db = client.db("reminder_app");
  await db.collection("reminders").updateOne(
    { _id: new ObjectId(params.id) },
    { $set: { text: body.text, time: body.time } }
  );
  return Response.json({ success: true });
}

export async function DELETE(req, { params }) {
  const client = await clientPromise;
  const db = client.db("reminder_app");
  await db.collection("reminders").deleteOne({ _id: new ObjectId(params.id) });
  return Response.json({ success: true });
}
