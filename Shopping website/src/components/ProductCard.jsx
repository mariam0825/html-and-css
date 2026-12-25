import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const discount = Math.round(product.discountPercentage || 0);
  const originalPrice =
    discount > 0 ? product.price / (1 - product.discountPercentage / 100) : null;

  const filledStars = Math.round(product.rating || 0);

  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="flex flex-col justify-between group">
      <Link to={`/products/${product.id}`} className="block">
        <div className="bg-[#F0EEED] rounded-2xl p-6 overflow-hidden">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-56 object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        <h3 className="font-bold text-base text-black mt-3 line-clamp-1 group-hover:underline">
          {product.title}
        </h3>
      </Link>

      {/* Rating Stars */}
      <div className="flex items-center gap-2 mt-1">
        <div className="flex text-[#FFC633] text-sm tracking-tight">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} className={star <= filledStars ? "" : "opacity-25"}>
              ★
            </span>
          ))}
        </div>
        <span className="text-xs text-black/60">
          {Number(product.rating).toFixed(1)}/5
        </span>
      </div>

      {/* Price + Strikethrough + Discount Pill */}
      <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
        <span className="text-xl font-bold text-black">
          ${product.price.toFixed(2)}
        </span>
        {originalPrice && (
          <>
            <span className="text-base font-medium text-black/40 line-through">
              ${originalPrice.toFixed(2)}
            </span>
            <span className="text-xs font-medium text-[#FF3333] bg-[#FF3333]/10 px-2.5 py-0.5 rounded-full">
              -{discount}%
            </span>
          </>
        )}
      </div>

      <button
        onClick={handleAdd}
        className="w-full bg-black text-white text-sm font-medium py-2.5 mt-3 rounded-full hover:bg-black/85 cursor-pointer transition"
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;