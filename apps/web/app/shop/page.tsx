import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/product";
import type { Product } from "../../data/product";

export default function ShopPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 px-8 py-16">
        <div className="mx-auto max-w-7xl">

          <h1 className="mb-3 text-5xl font-bold text-white">
            Shop Fabrics
          </h1>

          <p className="mb-12 text-gray-400">
            Browse our premium collection of luxury fabrics.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product: Product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}