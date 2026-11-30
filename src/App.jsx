import React, { useContext, useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import Navbar from "./Components/Navbar";
import ProductCards from "./Components/ProductCards";
import Cart from "./Components/Cart";
import { MyShop } from "./MyContext";

const App = () => {
  const [products, setProducts] = useState([]);
  console.log(products);
  let { cartItems, setCartItems, isCartOpen } = useContext(MyShop);

  useEffect(()=>{
    const fetchUsers = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch (err) {
      alert(err.message);
    }
  };
fetchUsers()

  },[])

  const handleAddToCart = (product) => {
    const existingProduct = cartItems.find((item) => item.id === product.id);

    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen flex flex-col gap-4 p-3">
      <Navbar />

      {isCartOpen ? (
        <div>
          <Cart cartItems={cartItems} setCartItems={setCartItems} />
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-4">
          {products.map((val) => {
            return (
              <ProductCards
                key={val.id}
                products={val}
                handleAddToCart={handleAddToCart}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default App;
