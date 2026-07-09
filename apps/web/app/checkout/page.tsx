import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function CheckoutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <h1 className="mb-12 text-5xl font-bold text-yellow-500">
            Checkout
          </h1>

          <div className="grid gap-10 lg:grid-cols-3">

            {/* Shipping Information */}
            <div className="space-y-6 rounded-2xl bg-slate-900 p-8 lg:col-span-2">

              <h2 className="text-3xl font-bold">
                Shipping Information
              </h2>

              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <input
                type="text"
                placeholder="Delivery Address"
                className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

              <div className="grid gap-6 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="State"
                  className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
                />

                <input
                  type="text"
                  placeholder="City"
                  className="rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              <textarea
                rows={5}
                placeholder="Order Notes"
                className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
              />

            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl bg-slate-900 p-8">

              <h2 className="mb-8 text-3xl font-bold">
                Order Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Luxury Swiss Lace</span>
                  <span>₦400,000</span>
                </div>

                <div className="flex justify-between">
                  <span>Arizona Luxury Fabric</span>
                  <span>₦20,000</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₦5,000</span>
                </div>

                <hr className="border-slate-700" />

                <div className="flex justify-between text-2xl font-bold text-yellow-500">
                  <span>Total</span>
                  <span>₦425,000</span>
                </div>

              </div>

              <button className="mt-10 w-full rounded-xl bg-yellow-500 py-4 text-lg font-bold text-black transition hover:bg-yellow-400">
                Proceed to Payment
              </button>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}