import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-6xl font-extrabold text-white mb-4">404</h1>
      <p className="text-lg text-white/70 mb-8">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-primary text-black font-semibold hover:bg-primary-glow transition-all"
      >
        Return Home
      </Link>
    </div>
  );
}
