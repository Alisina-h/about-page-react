import React, { useContext } from "react";
import { ShopContext } from "../components/ShopContextProvider";
import { assets } from "../assets/assets";

const Card = () => {
  const { cart, removeFromCart } = useContext(ShopContext);

  return (
    <div className="flex flex-col gap-10">
      <div className="text-5xl font-bold mt-10">SHOPINGBAG</div>

      {cart.map(item => (
        <div className="flex gap-4" key={`${item._id}-${item.size}`}>
          <img
            src={item.image?.[0] || "https://via.placeholder.com/200"}
            alt={item.name}
            className="w-[200px] h-50"
          />

          <div>
            <p className="font-bold">{item.name}</p>
            <p>
              <span className="font-bold">Size: </span> {item.size}
            </p>
            <p>
              <span className="font-bold">Price</span>: {item.price} kr
            </p>
            
            {/* Här visas quantity */}
            <p>
              <span className="font-bold">Quantity:</span> {item.quantity || 1}
            </p>

            {/* Ta bort produkt */}
            <img
              className="h-5 w-5 mt-10 cursor-pointer"
              src={assets.bin_icon}
              alt="Remove"
              onClick={() => removeFromCart(item._id, item.size)}
            />
          </div>


         
        </div>
      ))}

     
    </div>
  );
};

export default Card;
