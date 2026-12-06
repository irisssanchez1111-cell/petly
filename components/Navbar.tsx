"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#8EBD9D]/40 bg-[#EEE5C2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-[#1B475D]"
        >
          <span>petly</span>
          <span className="inline-block h-3 w-3 rounded-full bg-[#FAD564] ring-2 ring-[#1B475D]" />
        </Link>
      </div>
    </header>
  );
}