import { Link, useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-4">
          Product not found
        </h2>

        <Link to="/products" className="text-blue-500">
            Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-4">
        {product.name}
      </h2>

      <p className="text-gray-600 mb-6">
        {product.description}
      </p>

      <Link to="/products" className="bg-gray-800 text-white px-4 py-2 rounded-lg">
        Back
      </Link>
    </div>
  );
}

export default ProductDetails;