import Link from "next/link";
import { Product } from "../data/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-yellow-500/20 bg-black shadow-lg transition duration-300 hover:-translate-y-2 hover:border-yellow-500">

      <div className="flex h-56 items-center justify-center bg-slate-800">
        <span className="text-6xl">🧵</span>
      </div>

      <div className="p-6">

        <span className="text-sm text-yellow-500">
          {product.category}
        </span>

        <h3 className="mt-2 text-xl font-bold text-white">
          {product.name}
        </h3>

        <p className="mt-4 text-2xl font-bold text-yellow-500">
          ₦{product.price.toLocaleString()}
        </p>

        <Link
          href={`/shop/${product.id}`}
          className="mt-6 block w-full rounded-lg bg-yellow-500 py-3 text-center font-semibold text-black transition hover:bg-yellow-400"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}