import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">
        <section className="mx-auto max-w-7xl px-6 py-20">

          <div className="mb-14 text-center">
            <h1 className="text-5xl font-bold text-yellow-500">
              Contact Us
            </h1>

            <p className="mt-4 text-lg text-gray-400">
              We'd love to hear from you. Reach out to us for fabric orders,
              logistics services, partnerships, or general enquiries.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">

            {/* Contact Information */}
            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

              <h2 className="mb-8 text-3xl font-semibold text-yellow-500">
                Contact Information
              </h2>

              <div className="space-y-6">

                <div>
                  <h3 className="font-semibold text-yellow-400">
                    📍 Office Address
                  </h3>
                  <p className="text-gray-300">
                    Kano, Nigeria
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-yellow-400">
                    📞 Phone
                  </h3>
                  <p className="text-gray-300">
                    +234 802 560 3006
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-yellow-400">
                    📧 Email
                  </h3>
                  <p className="text-gray-300">
                    info@aytextileslogistics.ng
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-yellow-400">
                    🕒 Working Hours
                  </h3>
                  <p className="text-gray-300">
                    Monday - Saturday
                    <br />
                    8:00 AM – 6:00 PM
                  </p>
                </div>

              </div>

            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

              <h2 className="mb-8 text-3xl font-semibold text-yellow-500">
                Send Us a Message
              </h2>

              <form className="space-y-6">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-4 outline-none focus:border-yellow-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-4 outline-none focus:border-yellow-500"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-4 outline-none focus:border-yellow-500"
                />

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-4 outline-none focus:border-yellow-500"
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-yellow-500 py-4 font-bold text-black transition hover:bg-yellow-400"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}