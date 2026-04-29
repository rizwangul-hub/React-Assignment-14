import { useParams } from "react-router-dom";

const ProductDetails=() =>{
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$500",
      description: "High performance laptop for work and gaming"
    },
    {
      id: 2,
      name: "Phone",
      price: "$300",
      description: "Latest smart phone with great camera"
    },
    {
      id: 3,
      name: "Headphones",
      price: "$100",
      description: "Noise cancelling headphones"
    }
  ];

  const product = products.find((p) => p.id == id);

  return (
    <div className="flex justify-center items-center h-[70vh]">
      <div className="border p-6 rounded-lg shadow-md w-80">
        <h1 className="text-2xl font-bold mb-4">Product Details</h1>

        <h2 className="text-xl">{product.name}</h2>
        <p className="text-green-600 font-semibold">{product.price}</p>
        <p className="text-gray-600 mt-2">{product.description}</p>
      </div>
    </div>
  );
}

export default ProductDetails;