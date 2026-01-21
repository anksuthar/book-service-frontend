import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-8">

        <div className="grid md:grid-cols-3 gap-6">

          <div>
            <h3 className="font-bold mb-2">TaskApp</h3>
            <p className="text-sm text-gray-600">
              Best platform to create and complete tasks.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-2">Important Links</h3>

            <ul className="space-y-1 text-sm">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">Contact</h3>
            <p className="text-sm">support@taskapp.com</p>
          </div>

        </div>

        <div className="text-center text-sm text-gray-500 mt-6">
          © 2025 TaskApp. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
