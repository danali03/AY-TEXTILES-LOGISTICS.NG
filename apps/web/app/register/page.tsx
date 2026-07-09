import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

          <h1 className="mb-2 text-center text-4xl font-bold text-yellow-500">
            Create Account
          </h1>

          <p className="mb-8 text-center text-gray-400">
            Join AY-TEXTILES-LOGISTICS.NG
          </p>

          <form className="space-y-5">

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
              type="password"
              placeholder="Password"
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <button
              className="w-full rounded-lg bg-yellow-500 py-4 font-bold text-black transition hover:bg-yellow-400"
            >
              Create Account
            </button>

          </form>

          <p className="mt-8 text-center text-gray-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-yellow-500 hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}