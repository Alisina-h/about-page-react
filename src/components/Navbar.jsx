import React, { useContext, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { assets } from '../assets/assets';
import { ShopContext } from './ShopContextProvider';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { cart, showSearch, setShowSearch, setSearchTerm } = useContext(ShopContext);



  return (
    <div className='flex items-center justify-around py-5 font-medium px-4'>
      <p className='text-xl font-bold mr-auto'>Alisina.ash</p>


      <img
        onClick={() => setShowSearch(!showSearch)}
        src={assets.search_icon}
        alt=""
        className='h-[25px] mr-4'
      />
      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to='/' className='hover:text-black'>Home</NavLink>
        <NavLink to='/products' className='hover:text-black'>Products</NavLink>
        <NavLink to='/about' className='hover:text-black'>About</NavLink>


        <NavLink to="/card" className="relative">
          <img className='w-[20px]' src={assets.cart_icon} alt="" />
          <span className="absolute w-[15px] -bottom-2 -right-1 h-4 rounded-full bg-black text-white text-xs flex items-center justify-center">
            {cart.length}
          </span>
        </NavLink>


      </ul>

      <div className='flex sm:hidden items-center gap-6'>
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className='w-5 cursor-pointer'
          alt=""
        />
      </div>

      {/* Mobilmeny */}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
        <div className='flex flex-col text-gray-600'>
          <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
            <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="Back" />
            <p>BACK</p>
          </div>

          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/products'>Products</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
