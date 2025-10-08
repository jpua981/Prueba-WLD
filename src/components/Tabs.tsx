"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Tabs() {
  const path = usePathname();

  const items = [
    { href: "/", label: "Tokens" },
    { href: "/portfolio", label: "Mi cartera" },
    { href: "/sentiment", label: "Sentimiento" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 bg-black/60 backdrop-blur border-t border-zinc-800">
      <div className="mx-auto grid max-w-md grid-cols-3">
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            className={`px-4 py-3 text-center text-sm ${
              path === i.href ? "text-white" : "text-zinc-400"
            }`}
          >
            {i.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
