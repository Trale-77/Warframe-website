import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-display text-8xl font-bold text-warframe-gold mb-4">404</h1>
      <h2 className="font-display text-2xl font-bold text-warframe-text mb-2">Item Not Found</h2>
      <p className="text-warframe-muted mb-8 max-w-md">
        This page doesn&apos;t exist in the Warframe database. It may have been removed or the URL may be incorrect.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}
