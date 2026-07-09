import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">

      <div className="w-full max-w-md rounded-2xl border border-yellow-500/20 bg-slate-900 p-8">

        <h1 className="mb-3 text-center text-4xl font-bold text-yellow-500">
          Admin Login
        </h1>

        <p className="mb-8 text-center text-gray-400">
          AY-TEXTILES-LOGISTICS.NG
        </p>

        <form className="space-y-5">

          <input
            type="email"
            placeholder="Admin Email"
            className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <button
            className="w-full rounded-lg bg-yellow-500 py-4 font-bold text-black transition hover:bg-yellow-400"
          >
            Login
          </button>

        </form>

        <div className="mt-8 text-center">

          <Link
            href="/"
            className="text-yellow-500 hover:underline"
          >
            ← Back to Website
          </Link>

        </div>

      </div>

    </main>
  );
}