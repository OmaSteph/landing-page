"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full flex justify-between items-center py-4 px-6 bg-white shadow">
      <h1 className="text-2xl font-bold text-gray-700">My Landing</h1>

      <div className="flex gap-6 text-gray-700">
        <Link
          href="/"
          className={clsx(
            "hover:text-blue-600",
            pathname === "/" && "text-blue-600 font-semibold"
          )}
        >
          Home
        </Link>

        <Link
          href="#features"
          className="hover:text-blue-600"
        >
          Features
        </Link>

        <Link
          href="#cta"
          className="hover:text-blue-600"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}
