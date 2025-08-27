"use client";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <h1 className="font-bold text-lg">Reminder Dashboard</h1>
      <Button
        variant="destructive"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        Logout
      </Button>
    </nav>
  );
}
