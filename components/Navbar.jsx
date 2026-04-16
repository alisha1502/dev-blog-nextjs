import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <Link
        href="/"
        className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
      >
        ✍️ Dev Blog
      </Link>
      <div className="flex gap-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <a
        
          href="https://github.com/alisha1502"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 transition-colors"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}