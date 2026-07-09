import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}

      <aside className="w-72 bg-black border-r border-yellow-500/20">

        <div className="p-8">

          <h1 className="text-3xl font-bold text-yellow-500">
            AY Admin
          </h1>

          <p className="text-gray-500">
            Management Panel
          </p>

        </div>

        <nav className="space-y-2 px-4">

          <Link href="/admin/dashboard" className="block rounded-lg p-4 hover:bg-slate-800">
            📊 Dashboard
          </Link>

          <Link href="/admin/products" className="block rounded-lg p-4 hover:bg-slate-800">
            📦 Products
          </Link>

          <Link href="/admin/orders" className="block rounded-lg p-4 hover:bg-slate-800">
            🛒 Orders
          </Link>

          <Link href="/admin/logistics" className="block rounded-lg p-4 hover:bg-slate-800">
            🚚 Logistics
          </Link>

          <Link href="/admin/customers" className="block rounded-lg p-4 hover:bg-slate-800">
            👥 Customers
          </Link>

          <Link href="/admin/tracking" className="block rounded-lg p-4 hover:bg-slate-800">
            📍 Tracking
          </Link>

          <Link href="/admin/settings" className="block rounded-lg p-4 hover:bg-slate-800">
            ⚙ Settings
          </Link>

        </nav>

      </aside>

      {/* Main Content */}

      <main className="flex-1 p-10">
        {children}
      </main>

    </div>
  );
}