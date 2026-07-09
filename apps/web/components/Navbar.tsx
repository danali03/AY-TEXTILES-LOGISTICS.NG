import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-yellow-500/20 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}
        <div>
          <Link href="/">
            <h1 className="cursor-pointer text-2xl font-bold text-yellow-500">
              AY TEXTILES
            </h1>
          </Link>

          <p className="text-xs tracking-[4px] text-gray-400">
            LUXURY FABRICS • TRUSTED DELIVERY
          </p>
        </div>

        {/* Navigation */}
        <div className="hidden gap-8 text-white md:flex">

          <Link href="/">Home</Link>

          <Link href="/shop">Shop</Link>

          <Link href="/logistics">Logistics</Link>

          <Link href="/tracking">Track</Link>

          <Link href="/about">About</Link>

          <Link href="/contact">Contact</Link>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          <Link
            href="/login"
            className="rounded-lg border border-yellow-500 px-5 py-2 text-yellow-500 transition hover:bg-yellow-500 hover:text-black"
          >
            Login
          </Link>

          <Link
            href="/cart"
            className="rounded-lg bg-yellow-500 px-5 py-2 font-semibold text-black transition hover:bg-yellow-400"
          >
            Cart
          </Link>

        </div>

      </div>
    </nav>
  );
}