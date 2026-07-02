import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        Products
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;