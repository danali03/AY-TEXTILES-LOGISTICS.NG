import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function TrackingPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">

        {/* Hero */}
        <section className="border-b border-yellow-500/20 py-20">
          <div className="mx-auto max-w-5xl px-6 text-center">

            <h1 className="mb-6 text-5xl font-bold text-yellow-500">
              Track Your Shipment
            </h1>

            <p className="text-lg text-gray-300">
              Enter your tracking number below to view the latest delivery status.
            </p>

          </div>
        </section>

        {/* Search */}
        <section className="mx-auto max-w-4xl px-6 py-16">

          <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

            <h2 className="mb-8 text-center text-3xl font-bold">
              Shipment Tracking
            </h2>

            <div className="flex flex-col gap-4 md:flex-row">

              <input
                type="text"
                placeholder="Enter Tracking Number (e.g. AYL2026001234)"
                className="flex-1 rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <button className="rounded-lg bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400">
                Track
              </button>

            </div>

          </div>

        </section>

        {/* Demo Timeline */}
        <section className="mx-auto max-w-4xl px-6 pb-20">

          <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

            <h2 className="mb-8 text-center text-3xl font-bold text-yellow-500">
              Shipment Progress
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-semibold">Order Received</h3>
                  <p className="text-gray-400">
                    Your shipment has been registered.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-semibold">Package Collected</h3>
                  <p className="text-gray-400">
                    The package has been picked up.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-3xl">🚚</div>
                <div>
                  <h3 className="font-semibold">In Transit</h3>
                  <p className="text-gray-400">
                    Your shipment is on its way.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 opacity-50">
                <div className="text-3xl">📍</div>
                <div>
                  <h3 className="font-semibold">Out for Delivery</h3>
                </div>
              </div>

              <div className="flex items-center gap-4 opacity-50">
                <div className="text-3xl">🎉</div>
                <div>
                  <h3 className="font-semibold">Delivered</h3>
                </div>
              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}