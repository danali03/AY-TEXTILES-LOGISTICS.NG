// Local fallback products data to avoid missing-module errors.
const products = [
  { id: 1, name: "Premium Cotton", category: "Fabrics", price: 3500 },
  { id: 2, name: "Silk Blend", category: "Luxury", price: 12500 },
  { id: 3, name: "Linen Classic", category: "Fabrics", price: 7200 },
  { id: 4, name: "Velvet Satin", category: "Luxury", price: 16800 },
];

export default function Categories() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-4 text-center text-5xl font-bold text-white">
          Featured Products
        </h2>

        <p className="mb-16 text-center text-gray-400">
          Explore our premium collection of luxury fabrics.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product: any) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border border-yellow-500/20 bg-black transition hover:-translate-y-2 hover:border-yellow-500"
            >
              <div className="flex h-56 items-center justify-center bg-slate-800">
                <span className="text-6xl">🧵</span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white">
                  {product.name}
                </h3>

                <p className="mt-2 text-gray-400">
                  {product.category}
                </p>

                <p className="mt-4 text-2xl font-bold text-yellow-500">
                  ₦{product.price.toLocaleString()}
                </p>

                <button className="mt-6 w-full rounded-lg bg-yellow-500 py-3 font-semibold text-black transition hover:bg-yellow-400">
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}