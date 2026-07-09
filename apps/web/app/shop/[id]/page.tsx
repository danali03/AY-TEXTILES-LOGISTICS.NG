import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
// Safe import for products: fall back to empty array if module not found
let products: Product[] = [];
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require("../../../data/product");
  products = (mod && (mod.products || mod.default)) || [];
} catch (e) {
  products = [];
}

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = (products as Product[]).find(
    (item: Product) => item.id === Number(params.id)
  );

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 px-8 py-20">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2">

          {/* Image */}

          <div className="flex h-[500px] items-center justify-center rounded-3xl bg-slate-900">
            <span className="text-9xl">🧵</span>
          </div>

          {/* Product Info */}

          <div>

            <p className="text-yellow-500">
              {product.category}
            </p>

            <h1 className="mt-4 text-5xl font-bold text-white">
              {product.name}
            </h1>

            <h2 className="mt-8 text-4xl font-bold text-yellow-500">
              ₦{product.price.toLocaleString()}
            </h2>

            <p className="mt-8 leading-8 text-gray-400">
              Premium quality fabric suitable for weddings,
              ceremonies, luxury outfits and special occasions.
            </p>

            <button className="mt-10 rounded-xl bg-yellow-500 px-10 py-4 font-bold text-black hover:bg-yellow-400">
              Add to Cart
            </button>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}