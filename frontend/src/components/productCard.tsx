import { ShoppingBag, DollarSign, MapPin, ChevronRight } from "lucide-react";
import type { FC } from "react";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard: FC<ProductCardProps> = ({ product, onViewDetails }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-blue-500 flex flex-col justify-between">
      <div>
        <ShoppingBag size={32} className="text-blue-500 mb-3" />
        <h3
          className="text-2xl font-bold text-gray-900 mb-2 truncate"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Best Offer Info */}
        <div className="my-4 p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-700 font-medium flex items-center mb-1">
            <DollarSign size={16} className="mr-1" /> Best Price Offer:
          </p>
          <p className="text-3xl font-extrabold text-green-600">
            {product.bestPrice}
          </p>
          <p className="text-sm text-gray-600 flex items-center mt-1">
            <MapPin size={14} className="mr-1 text-gray-500" /> Found at: **
            {product.bestShop}**
          </p>
        </div>

        <p className="text-gray-500 text-sm italic line-clamp-2">
          {product.description}
        </p>
      </div>

      {/* View Details Button */}
      <button
        onClick={() => onViewDetails(product)}
        className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg font-bold flex items-center justify-center hover:bg-blue-700 transition"
      >
        View Offer Details
        <ChevronRight size={20} className="ml-2" />
      </button>
    </div>
  );
};

export default ProductCard;
