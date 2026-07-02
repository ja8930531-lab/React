import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-xl font-semibold mb-2">
        {product.name}
      </h3>

      <p className="text-gray-600 mb-4">
        {product.description}
      </p>

      <Link to={`/products/${product.id}`} className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
        View Details
      </Link>
    </div>
  );
}

export default ProductCard;