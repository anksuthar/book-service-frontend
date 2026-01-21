import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            TaskApp
          </Link>

          {/* Desktop Menu - rendered on SERVER */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/tasks" className="hover:text-blue-600">Tasks</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>

            <Link
              href="/login"
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Register
            </Link>
          </nav>

          {/* Only mobile toggle is client */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
