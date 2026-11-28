import React, { useContext } from "react";
import { MyShop } from "../MyContext";

const Navbar = () => {
  let { setIsCartOpen } = useContext(MyShop);

  return (
    <div className="flex w-full justify-between items-center px-6 bg-gray-900 text-white sticky top-0 z-50 ">
      <div>
        <img
          className="h-15 "
          src="https://cdn-icons-png.flaticon.com/128/2445/2445037.png"
          alt="Logo"
        />
      </div>

      <div className="flex gap-20 font-bold text-xl">
        <p
          className="cursor-pointer transition-colors hover:text-indigo-400"
          onClick={() => {
            setIsCartOpen(false);
          }}
        >
          Home
        </p>
        <p
          className="cursor-pointer transition-colors hover:text-indigo-400"
          onClick={() => {
            setIsCartOpen(true);
          }}
        >
          Cart
        </p>
      </div>

      <div>
        <img
          className="h-18 rounded-full"
          src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png"
          alt="Profile Image"
        />
      </div>
    </div>
  );
};

export default Navbar;
