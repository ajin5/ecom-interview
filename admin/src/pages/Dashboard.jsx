import { useEffect, useState } from "react";

export default function Dashboard() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {

        const token = localStorage.getItem("token");

const res = await fetch("http://localhost:5000/api/product/products", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

        const data = await res.json();
        console.log("API RESPONSE:", data);

        setProducts(data.allProducts);

      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchProducts();

  }, []);

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">Products</h1>

      <div className="grid gap-4">

        {products.map((product, index) => (
          <div
            key={product._id}
            className="border p-4 rounded shadow"
          >
            <h2 className="text-lg font-semibold">
              {product.title}
            </h2>

            <p className="text-gray-600">
              {product.description}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}