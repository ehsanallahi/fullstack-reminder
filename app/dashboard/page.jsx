"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const { data: session } = useSession();
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState({ text: "", time: "" });

  useEffect(() => {
    fetch("/api/reminders")
      .then((res) => res.json())
      .then(setReminders);
  }, []);

  const addReminder = async () => {
    const res = await fetch("/api/reminders", {
      method: "POST",
      body: JSON.stringify(newReminder),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    setReminders([...reminders, { _id: data.insertedId, ...newReminder }]);
    setNewReminder({ text: "", time: "" });
  };

  const deleteReminder = async (id) => {
    await fetch(`/api/reminders/${id}`, { method: "DELETE" });
    setReminders(reminders.filter((r) => r._id !== id));
  };

  if (!session) return <p className="text-center mt-10">Not authenticated</p>;
  
  return (
    
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Welcome, {session.user.name}</h1>
        <Button onClick={() => signOut({ callbackUrl: "/" })}>Logout</Button>
      </div>

      {/* Add Reminder Form */}
      <Card className="mt-6 p-4">
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Reminder text"
              value={newReminder.text}
              onChange={(e) =>
                setNewReminder({ ...newReminder, text: e.target.value })
              }
            />
            <Input
              type="datetime-local"
              value={newReminder.time}
              onChange={(e) =>
                setNewReminder({ ...newReminder, time: e.target.value })
              }
            />
            <Button onClick={addReminder}>Add</Button>
          </div>
        </CardContent>
      </Card>

      {/* Reminders List */}
      <div className="mt-6 grid gap-4">
        {reminders.map((r) => (
          <Card key={r._id}>
            <CardContent className="flex justify-between items-center p-4">
              <div>
                <p className="font-medium">{r.text}</p>
                <p className="text-sm text-gray-500">{r.time}</p>
              </div>
              <Button variant="destructive" onClick={() => deleteReminder(r._id)}>
                Delete
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
