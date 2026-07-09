import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function AccountPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">

        {/* Welcome */}
        <section className="border-b border-yellow-500/20 py-16">
          <div className="mx-auto max-w-7xl px-6">

            <h1 className="text-5xl font-bold text-yellow-500">
              Welcome Back 👋
            </h1>

            <p className="mt-4 text-lg text-gray-400">
              Manage your orders, deliveries and account.
            </p>

          </div>
        </section>

        {/* Statistics */}
        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-4">

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-yellow-500">5</h2>
            <p className="mt-2 text-gray-400">Orders</p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-yellow-500">2</h2>
            <p className="mt-2 text-gray-400">Deliveries</p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-yellow-500">3</h2>
            <p className="mt-2 text-gray-400">Cart Items</p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-yellow-500">8</h2>
            <p className="mt-2 text-gray-400">Wishlist</p>
          </div>

        </section>

        {/* Quick Actions */}
        <section className="mx-auto max-w-7xl px-6 pb-16">

          <h2 className="mb-8 text-3xl font-bold">
            Quick Actions
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <Link
              href="/shop"
              className="rounded-xl bg-slate-900 p-8 text-center transition hover:bg-yellow-500 hover:text-black"
            >
              🛍
              <p className="mt-4 font-semibold">
                Shop Fabrics
              </p>
            </Link>

            <Link
              href="/logistics"
              className="rounded-xl bg-slate-900 p-8 text-center transition hover:bg-yellow-500 hover:text-black"
            >
              🚚
              <p className="mt-4 font-semibold">
                Book Delivery
              </p>
            </Link>

            <Link
              href="/tracking"
              className="rounded-xl bg-slate-900 p-8 text-center transition hover:bg-yellow-500 hover:text-black"
            >
              📍
              <p className="mt-4 font-semibold">
                Track Shipment
              </p>
            </Link>

            <Link
              href="/contact"
              className="rounded-xl bg-slate-900 p-8 text-center transition hover:bg-yellow-500 hover:text-black"
            >
              ☎️
              <p className="mt-4 font-semibold">
                Contact Support
              </p>
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}