import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Luxury Swiss Lace",
    category: "Lace",
    price: "₦400,000",
    stock: 25,
  },
  {
    id: 2,
    name: "Arizona Luxury Fabric",
    category: "Cotton",
    price: "₦20,000",
    stock: 80,
  },
  {
    id: 3,
    name: "Bruno Lace",
    category: "Luxury",
    price: "₦400,000",
    stock: 12,
  },
];

export default function AdminProductsPage() {
  return (
    <>
      <div className="mb-8 flex items-center justify-between">

        <div>
          <h1 className="text-5xl font-bold text-yellow-500">
            Products
          </h1>

          <p className="mt-2 text-gray-400">
            Manage your fabrics and inventory.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="rounded-lg bg-yellow-500 px-6 py-3 font-bold text-black transition hover:bg-yellow-400"
        >
          + Add Product
        </Link>

      </div>

      <div className="overflow-hidden rounded-2xl bg-slate-900">

        <table className="w-full">

          <thead className="bg-black">

            <tr>

              <th className="p-5 text-left">Product</th>

              <th className="p-5 text-left">Category</th>

              <th className="p-5 text-left">Price</th>

              <th className="p-5 text-left">Stock</th>

              <th className="p-5 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr
                key={product.id}
                className="border-t border-slate-800"
              >

                <td className="p-5">
                  {product.name}
                </td>

                <td className="p-5">
                  {product.category}
                </td>

                <td className="p-5">
                  {product.price}
                </td>

                <td className="p-5">
                  {product.stock}
                </td>

                <td className="space-x-2 p-5 text-center">

                  <button className="rounded bg-blue-600 px-4 py-2">
                    Edit
                  </button>

                  <button className="rounded bg-red-600 px-4 py-2">
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}