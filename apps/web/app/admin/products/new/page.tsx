export default function NewProductPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-10 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="mb-2 text-5xl font-bold text-yellow-500">
          Add New Product
        </h1>

        <p className="mb-10 text-gray-400">
          Fill in the product information below.
        </p>

        <form className="space-y-6 rounded-2xl bg-slate-900 p-8">

          <div>
            <label className="mb-2 block font-semibold">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Luxury Swiss Lace"
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Category
            </label>

            <select className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500">

              <option>Lace</option>

              <option>Cotton</option>

              <option>Senator</option>

              <option>Silk</option>

              <option>Velvet</option>

            </select>

          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Price (₦)
            </label>

            <input
              type="number"
              placeholder="400000"
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Quantity in Stock
            </label>

            <input
              type="number"
              placeholder="50"
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Product Description
            </label>

            <textarea
              rows={5}
              placeholder="Write a short description..."
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Upload Product Image
            </label>

            <input
              type="file"
              className="w-full rounded-lg bg-slate-800 p-4"
            />
          </div>

          <div className="flex items-center gap-3">

            <input
              type="checkbox"
              id="featured"
            />

            <label htmlFor="featured">
              Feature this product on homepage
            </label>

          </div>

          <button
            className="rounded-xl bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
          >
            Save Product
          </button>

        </form>

      </div>

    </main>
  );
}