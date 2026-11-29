import React, { useContext } from "react";
import { ShoppingCart, Star, Heart, ArrowUpRight } from "lucide-react";
import { MyShop } from "../MyContext";

const ProductCard = ({ products, handleAddToCart }) => {
  let { setIsCartOpen } = useContext(MyShop);
  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#171923] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-500/10">
      {/* Image Section */}
      <div className="relative flex h-64 items-center justify-center bg-[#202330] p-8">
        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium capitalize text-gray-300 backdrop-blur-md">
          {products.category}
        </span>

        {/* Wishlist */}
        <button className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400">
          <Heart size={19} />
        </button>

        {/* Product Image */}
        <img
          src={products.image}
          alt={products.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* View Product */}
        <button className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition hover:bg-indigo-500">
          <ArrowUpRight size={20} />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">
        {/* Rating */}
        <div className="mb-3 flex items-center gap-2">
          <div className="flex items-center gap-1 text-amber-400">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-semibold text-gray-200">
              {products.rating.rate}
            </span>
          </div>

          <span className="text-xs text-gray-500">
            ({products.rating.count} reviews)
          </span>
        </div>

        {/* Title */}
        <h2 className="mb-2 line-clamp-2 min-h-12 text-lg font-bold leading-6 text-white transition-colors group-hover:text-indigo-400">
          {products.title}
        </h2>

        {/* Description */}
        <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-400">
          {products.description}
        </p>

        {/* Price & Button */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <div>
            <p className="text-xs text-gray-500">Price</p>
            <h3 className="text-2xl font-bold text-white">${products.price}</h3>
          </div>

          <button
            onClick={() => {
              handleAddToCart(products);
              setIsCartOpen(true);
            }}
            className="flex cursor-pointer cditems-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-indigo-500 active:scale-95"
          >
            <ShoppingCart size={17} />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
