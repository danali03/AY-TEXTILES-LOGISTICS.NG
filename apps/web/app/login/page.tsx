import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function LoginPage() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16">
        <div className="w-full max-w-md rounded-2xl border border-yellow-500/20 bg-slate-900 p-8 shadow-xl">

          <h1 className="mb-2 text-center text-4xl font-bold text-yellow-500">
            Welcome Back
          </h1>

          <p className="mb-8 text-center text-gray-400">
            Sign in to your account
          </p>

          <form className="space-y-5">

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-lg bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-yellow-500 hover:underline"
              >
                Forgot Password?
              </Link>

            </div>

            <button
              className="w-full rounded-lg bg-yellow-500 py-4 font-bold text-black transition hover:bg-yellow-400"
            >
              Login
            </button>

          </form>

          <p className="mt-8 text-center text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-yellow-500 hover:underline"
            >
              Create one
            </Link>
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}