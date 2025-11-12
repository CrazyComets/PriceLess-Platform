import type { Product } from "../mocks/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="p-4 bg-white rounded shadow-md flex flex-col items-center">
      <img src={product.image} alt={product.name} className="w-32 h-32 object-cover rounded mb-2" />
      <p className="font-bold">{product.name}</p>
      <p className="text-gray-700">{product.price}RON</p>
      <button className="mt-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
        Buy
      </button>
    </div>
  );
}
