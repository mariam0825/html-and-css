import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useGetSingleProductQuery } from "../services/productApi";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: product, isLoading, isError } = useGetSingleProductQuery(id);

  if (isLoading) {
    return <h2 className="p-8 text-lg">Loading product...</h2>;
  }

  if (isError || !product) {
    return <h2 className="p-8 text-lg text-red-600">Could not load product.</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <Link to="/" className="text-sm text-gray-600 hover:underline">
        ← Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
        <div className="border rounded-lg p-6 flex items-center justify-center bg-gray-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full max-h-96 object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-wide text-gray-500">
            {product.category}
          </p>
          <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
          <p className="text-yellow-600 mt-2">Rating: {product.rating} / 5</p>
          <p className="text-2xl font-semibold mt-4">${product.price}</p>
          <p className="text-gray-700 mt-4 leading-relaxed">
            {product.description}
          </p>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="mt-6 w-fit bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;