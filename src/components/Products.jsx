import { Link, Outlet } from "react-router-dom";
const Products=()=> {
  const products = [
    { id: 1, name: "Laptop", price: "$500" },
    { id: 2, name: "Phone", price: "$300" },
    { id: 3, name: "Headphones", price: "$100" }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="flex gap-4 mb-6">
        <Link className="bg-gray-200 px-4 py-2 rounded" to="">
          All Products
        </Link>

        <Link className="bg-gray-200 px-4 py-2 rounded" to="featured">
          Featured
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-600">{item.price}</p>

            <Link to={`/product/${item.id}`}>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded w-full">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>

      <Outlet />
    </div>
  );
}

export default Products;