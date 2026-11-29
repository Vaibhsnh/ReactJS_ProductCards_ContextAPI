
import React, { useContext } from "react";
import {
  ShoppingBag,
  ArrowLeft,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";
import { MyShop } from "../MyContext";

const Cart = () => {

  let { cartItems, setCartItems }=useContext(MyShop);

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // Remove product
  const removeItem = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10 text-white sm:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <div className="mb-2 flex items-center gap-3">
            <ShoppingBag className="text-indigo-400" size={28} />

            <h1 className="text-3xl font-bold">
              Shopping Cart
            </h1>
          </div>

          <p className="text-sm text-gray-400">
            Review your items before checkout.
          </p>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (

          <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-gray-900 px-5 text-center">

            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-indigo-500/10">
              <ShoppingCart
                size={42}
                className="text-indigo-400"
              />
            </div>

            <h2 className="mb-3 text-2xl font-bold">
              Your cart is empty!
            </h2>

            <p className="max-w-sm text-sm leading-6 text-gray-400">
              Looks like you haven't added anything to your cart yet.
              Explore our products and find something you'll love.
            </p>

          </div>

        ) : (

          /* Cart with Products */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

            {/* Products */}
            <div className="space-y-4 lg:col-span-2">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-gray-900 p-5 transition hover:border-indigo-500/30 sm:flex-row sm:items-center"
                >

                  {/* Image */}
                  <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-xl bg-gray-800 p-4 sm:w-32">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Details */}
                  <div className="min-w-0 flex-1">

                    <span className="text-xs font-medium uppercase tracking-wider text-indigo-400">
                      {item.category}
                    </span>

                    <h2 className="mt-2 line-clamp-2 font-semibold text-white">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-lg font-bold text-white">
                      ${item.price.toFixed(2)}
                    </p>

                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">

                    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-gray-800 p-2">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="text-gray-400 cursor-pointer transition hover:text-white"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-5 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="text-gray-400 cursor-pointer transition hover:text-white"
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex cursor-pointer items-center gap-2 text-xs text-gray-500 transition hover:text-red-400"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>

                  </div>

                  {/* Item Total */}
                  <div className="text-right sm:min-w-24">
                    <p className="text-xs text-gray-500">
                      Item Total
                    </p>

                    <p className="mt-1 font-bold text-indigo-400">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                </div>

              ))}

            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl border border-white/10 bg-gray-900 p-6">

              <h2 className="mb-6 text-xl font-bold">
                Order Summary
              </h2>

              <div className="space-y-4 border-b border-white/10 pb-5">

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>

                  <span className="font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    Shipping
                  </span>

                  <span className="font-medium text-emerald-400">
                    Free
                  </span>
                </div>

              </div>

              {/* Total */}
              <div className="mt-5 flex items-center justify-between">

                <span className="font-semibold text-gray-300">
                  Total Amount
                </span>

                <span className="text-2xl font-bold text-white">
                  ${total.toFixed(2)}
                </span>

              </div>

              {/* Checkout */}
              <button
                className="mt-6 cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Secure checkout · Safe and encrypted
              </p>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
