import { useState, type FC } from "react";
import { Link } from "react-router-dom";
import {
  List,
  DollarSign,
  Info,
  CornerUpLeft,
  ChevronRight,
} from "lucide-react";
import { mockProducts } from "../mocks/mockProducts";
import { useAuth } from "../context/AuthContext";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

const ProductsPage: FC = () => {
  const { hasAccess } = useAuth();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  // Restricted View
  if (!hasAccess) {
    return (
      <div className="p-10 text-center min-h-screen bg-red-50 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">
          Access Restricted! 🚫
        </h1>
        <p className="text-lg text-red-500 max-w-xl">
          To view the full product list and access the best deals from Agents,
          you must **buy the subscription** (User) or **stake SUI** (Agent).
        </p>
        <Link
          to="/access-gate"
          className="mt-8 inline-block py-3 px-8 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition shadow-lg"
        >
          Go to Access Gate
        </Link>
      </div>
    );
  }

  // Detailed Product View
  if (selectedProduct) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-8">
          <button
            onClick={() => setSelectedProduct(null)}
            className="flex items-center text-blue-600 hover:text-blue-800 font-semibold mb-6 transition"
          >
            <CornerUpLeft size={20} className="mr-2" /> Back to List
          </button>

          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            {selectedProduct.name}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {/* Section 1: Offer Details */}
            <div className="p-6 bg-green-50 rounded-lg border border-green-200 shadow-inner">
              <h2 className="text-2xl font-bold text-green-700 mb-3 flex items-center">
                <DollarSign size={24} className="mr-2" /> Best Offer Details
              </h2>
              <p className="text-5xl font-extrabold text-green-600 mb-2">
                {selectedProduct.bestPrice}
              </p>
              <p className="text-lg text-gray-700">
                Found by a PriceLess Agent at **{selectedProduct.bestShop}**.
              </p>
            </div>

            {/* Section 2: Description and Details */}
            <div className="p-6 bg-white rounded-lg shadow border-t-2 border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                <Info size={24} className="mr-2" /> About the Product
              </h2>
              <p className="text-gray-600 mb-4">
                {selectedProduct.description}
              </p>

              <ul className="space-y-2 text-gray-700">
                {selectedProduct.details.map((detail, index) => (
                  <li key={index} className="flex items-center">
                    <ChevronRight size={18} className="mr-2 text-blue-500" />{" "}
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button className="mt-10 w-full py-4 bg-blue-700 text-white text-xl font-bold rounded-lg hover:bg-blue-800 transition shadow-xl">
            Purchase Offer (Sui Interaction)
          </button>
        </div>
      </div>
    );
  }

  // List View (Default)
  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center flex items-center justify-center">
        <List size={36} className="mr-3 text-blue-500" /> PriceLess Offers List
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {mockProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
