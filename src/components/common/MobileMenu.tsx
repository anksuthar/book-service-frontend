"use client";

import { useState } from "react";
import Link from "next/link";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(!open)}>☰</button>

      {open && (
        <div className="absolute left-0 right-0 bg-white border-t p-4 flex flex-col gap-3">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/tasks">Tasks</Link>
          <Link href="/contact">Contact</Link>

          <Link className="border p-2 rounded" href="/login">
            Login
          </Link>

          <Link className="bg-blue-600 text-white p-2 rounded" href="/register">
            Register
          </Link>
        </div>
      )}
    </div>
  );
}
