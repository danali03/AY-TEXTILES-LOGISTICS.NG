interface Props {
  params: {
    id: string;
  };
}

export default function EditProductPage({ params }: Props) {
  return (
    <main className="min-h-screen bg-slate-950 p-10 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="mb-2 text-5xl font-bold text-yellow-500">
          Edit Product
        </h1>

        <p className="mb-10 text-gray-400">
          Editing Product #{params.id}
        </p>

        <form className="space-y-6 rounded-2xl bg-slate-900 p-8">

          <div>
            <label className="mb-2 block">
              Product Name
            </label>

            <input
              defaultValue="Luxury Swiss Lace"
              className="w-full rounded-lg bg-slate-800 p-4"
            />
          </div>

          <div>
            <label className="mb-2 block">
              Price
            </label>

            <input
              defaultValue="400000"
              className="w-full rounded-lg bg-slate-800 p-4"
            />
          </div>

          <div>
            <label className="mb-2 block">
              Stock
            </label>

            <input
              defaultValue="25"
              className="w-full rounded-lg bg-slate-800 p-4"
            />
          </div>

          <button className="rounded-lg bg-yellow-500 px-8 py-4 font-bold text-black hover:bg-yellow-400">
            Update Product
          </button>

        </form>

      </div>

    </main>
  );
}
