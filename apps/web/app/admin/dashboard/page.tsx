export default function DashboardPage() {
  return (
    <>
      <h1 className="mb-10 text-5xl font-bold text-yellow-500">
        Dashboard
      </h1>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl bg-slate-900 p-8">
          <p className="text-gray-400">Products</p>
          <h2 className="mt-3 text-5xl font-bold text-yellow-500">
            24
          </h2>
        </div>

        <div className="rounded-xl bg-slate-900 p-8">
          <p className="text-gray-400">Orders</p>
          <h2 className="mt-3 text-5xl font-bold text-yellow-500">
            13
          </h2>
        </div>

        <div className="rounded-xl bg-slate-900 p-8">
          <p className="text-gray-400">Customers</p>
          <h2 className="mt-3 text-5xl font-bold text-yellow-500">
            52
          </h2>
        </div>

        <div className="rounded-xl bg-slate-900 p-8">
          <p className="text-gray-400">Revenue</p>
          <h2 className="mt-3 text-3xl font-bold text-yellow-500">
            ₦2,450,000
          </h2>
        </div>

      </div>

      <div className="mt-12 rounded-xl bg-slate-900 p-8">
        <h2 className="mb-4 text-2xl font-bold">
          Recent Activity
        </h2>

        <ul className="space-y-3 text-gray-300">
          <li>✅ New order received</li>
          <li>🚚 Delivery booked</li>
          <li>👤 New customer registered</li>
          <li>📦 Product added</li>
        </ul>
      </div>
    </>
  );
}