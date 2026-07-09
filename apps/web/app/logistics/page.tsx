import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LogisticsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">

        {/* Hero */}
        <section className="border-b border-yellow-500/20 py-20">
          <div className="mx-auto max-w-7xl px-6 text-center">

            <h1 className="mb-6 text-5xl font-bold text-yellow-500">
              Logistics & Delivery Services
            </h1>

            <p className="mx-auto max-w-3xl text-lg text-gray-300">
              Fast, secure and reliable delivery for fabrics, parcels and
              business shipments across Nigeria.
            </p>

          </div>
        </section>

        {/* Services */}
        <section className="mx-auto max-w-7xl px-6 py-16">

          <h2 className="mb-10 text-4xl font-bold text-center text-white">
            Our Services
          </h2>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">
              <div className="mb-4 text-5xl">🚚</div>

              <h3 className="mb-4 text-2xl font-semibold text-yellow-500">
                Nationwide Delivery
              </h3>

              <p className="text-gray-300">
                We deliver fabrics and parcels safely to customers across Nigeria.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">
              <div className="mb-4 text-5xl">📦</div>

              <h3 className="mb-4 text-2xl font-semibold text-yellow-500">
                Parcel Delivery
              </h3>

              <p className="text-gray-300">
                Send documents, packages and business items quickly and securely.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">
              <div className="mb-4 text-5xl">🏢</div>

              <h3 className="mb-4 text-2xl font-semibold text-yellow-500">
                Business Logistics
              </h3>

              <p className="text-gray-300">
                Dedicated logistics solutions for businesses and wholesalers.
              </p>
            </div>

          </div>

        </section>

        {/* Booking Form */}
        <section className="mx-auto max-w-4xl px-6 pb-20">

          <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

            <h2 className="mb-8 text-center text-4xl font-bold text-yellow-500">
              Book a Delivery
            </h2>

            <form className="grid gap-6">

              <input
                type="text"
                placeholder="Full Name"
                className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <input
                type="text"
                placeholder="Pickup Address"
                className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <input
                type="text"
                placeholder="Delivery Address"
                className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <select className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500">
                <option>Select Package Type</option>
                <option>Fabric</option>
                <option>Documents</option>
                <option>Electronics</option>
                <option>Food</option>
                <option>Other</option>
              </select>

              <textarea
                rows={5}
                placeholder="Additional Information"
                className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <button
                className="rounded-lg bg-yellow-500 py-4 text-lg font-bold text-black transition hover:bg-yellow-400"
              >
                Book Delivery
              </button>

            </form>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}