import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function CartPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">

        <section className="mx-auto max-w-7xl px-6 py-16">

          <h1 className="mb-12 text-5xl font-bold text-yellow-500">
            Shopping Cart
          </h1>

          <div className="grid gap-10 lg:grid-cols-3">

            {/* Cart Items */}

            <div className="space-y-6 lg:col-span-2">

              {[1,2].map((item) => (

                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl bg-slate-900 p-6"
                >

                  <div className="flex items-center gap-6">

                    <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-slate-800 text-5xl">
                      🧵
                    </div>

                    <div>

                      <h2 className="text-2xl font-semibold">
                        Luxury Swiss Lace
                      </h2>

                      <p className="mt-2 text-gray-400">
                        ₦400,000
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-4">

                    <button className="rounded bg-yellow-500 px-3 py-1 font-bold text-black">
                      -
                    </button>

                    <span>1</span>

                    <button className="rounded bg-yellow-500 px-3 py-1 font-bold text-black">
                      +
                    </button>

                    <button className="ml-4 text-red-500">
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* Summary */}

            <div className="rounded-2xl bg-slate-900 p-8 h-fit">

              <h2 className="mb-8 text-3xl font-bold">
                Order Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₦800,000</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>₦5,000</span>
                </div>

                <hr className="border-slate-700" />

                <div className="flex justify-between text-2xl font-bold text-yellow-500">

                  <span>Total</span>

                  <span>₦805,000</span>

                </div>

              </div>

              <Link
                href="/checkout"
                className="mt-10 block rounded-xl bg-yellow-500 py-4 text-center text-lg font-bold text-black transition hover:bg-yellow-400"
              >
                Proceed to Checkout
              </Link>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}