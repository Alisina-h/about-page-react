import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../components/ShopContextProvider';
import ProductItem from '../components/ProductItem';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';


const Products = () => {
  const { products } = useContext(ShopContext);

  const [filterRubrik, setFilterRubrik] = useState("PRODUCTS");
  const [category, setCategory] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [subFilter, setSubFilter] = useState(false);
  const [productSize, setProductSize] = useState(""); // Starta med ett tomt värde för storlek
  const [subCategory, setSubCategory] = useState("");

  const { showSearch, setShowSearch, setSearchTerm, searchTerm } = useContext(ShopContext);

  const location = useLocation(); 
  const showSearchBar = location.pathname.startsWith("/product");

 
  useEffect(() => {
    let filteredProducts = products;

    // Filtrera på kategori
    filteredProducts = filteredProducts.filter(
      (item) => item.category === filterRubrik
    );

    if (subCategory) {
      filteredProducts = filteredProducts.filter(
        (item) => item.subCategory === subCategory
      );
    }

    // Filtrera på storlek om en storlek är vald
    if (productSize) {
      filteredProducts = filteredProducts.filter(
        (item) => item.sizes.includes(productSize)
      );
    }

    // Uppdatera category med filtrerade produkter
    setCategory(filteredProducts);
  }, [filterRubrik, productSize, subCategory]);

  return (
    <div className="flex flex-col gap-20">
      <h2 className="text-4xl font-bold">{filterRubrik}</h2>

      {setShowSearch && (
        <div className='flex gap-2 items-center justify-center bg-blue-50'>
          <input
            type="text"
            placeholder='search'
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`rounded-full border px-4 py-2 outline-none ${showSearch ? "block" : "hidden"}`}
          />


          <p className={`rounded-full border px-4 py-2 outline-none cursor-pointer ${showSearch ? "block" : "hidden"}`}
            onClick={() => setShowSearch(!showSearchBar)}>Stäng</p>

        </div>

      )}

      <ul className="flex gap-6">
        <li className="border p-2">
          <button
            className="cursor-pointer"
            onClick={() => setFilterRubrik("Women")}
          >
            Women
          </button>
        </li>
        <li className="border p-2">
          <button
            className="cursor-pointer"
            onClick={() => setFilterRubrik("Men")}
          >
            Men
          </button>
        </li>
        <li className="border p-2">
          <button
            className="cursor-pointer"
            onClick={() => setFilterRubrik("Kids")}
          >
            Kids
          </button>
        </li>
        <li className="ml-auto">
          <button
            className="text-xl cursor-pointer hover:bg-gray-100 p-1"
            onClick={() => setShowFilter(!showFilter)}
          >
            Filter
          </button>
        </li>
      </ul>

      {/* FILTER PANEL */}
      {showFilter && (
        <div className="absolute w-full right-0 bottom-0 top-0 md:w-[50%] transition-all bg-gray-50">
          <div className="flex flex-col h-full justify-between">

            <div className='flex mb-4'>
              <button onClick={() => setShowFilter(false)} className="text-lg font-bold cursor-pointer mt-6">Tillbacka</button>

              <p className="text-lg font-bold m-auto mt-6">Filter</p>

            </div>


            <ul className="flex flex-col text-xl gap-4 ml-4 mt-10">
              <li className="cursor-pointer hover:bg-white">
                <button onClick={() => setSubFilter(!subFilter)}>Storlek</button>
              </li>
              <li
                onClick={() => setSubCategory("Topwear")}
                className="cursor-pointer hover:bg-white"
              >
                TopWear
              </li>


              <li
                onClick={() => setSubCategory("Bottomwear")}
                className="cursor-pointer hover:bg-white"
              >
                Bottomwear
              </li>

            </ul>

            <div className="m-8">
              <button onClick={() => { setSubCategory("") }} className='border p-4'>Rensa</button>
            </div>
          </div>
        </div>
      )}

      {/* SUB FILTER */}
      {subFilter && (
        <div className="absolute w-full right-0 bottom-0 top-0 md:w-[50%] z-50 transition-all bg-gray-50">
          <div className="flex flex-col h-full justify-between">

            <div>
              <div className='flex mb-4'>
                <button onClick={() => setSubFilter(false)} className="text-lg font-bold cursor-pointer mt-6">Tillbacka</button>
                <p className="text-lg font-bold m-auto mt-6">Filter</p>
              </div>

              <ul className="flex text-xl gap-4 ml-4">
                <li><button onClick={() => setProductSize("S")}>[S]</button></li>
                <li><button onClick={() => setProductSize("M")}>[M]</button></li>
                <li><button onClick={() => setProductSize("L")}>[L]</button></li>
                <li><button onClick={() => setProductSize("XL")}>[XL]</button></li>
              </ul>
            </div>

            <div className="m-8">
              <button onClick={() => { setProductSize("") }} className='border p-4'>Rensa</button>
            </div>

          </div>
        </div>
      )}


      {/* VISA FILTRERADE PRODUKTER */}

      {filterRubrik == 'PRODUCTS' && (


        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6">
          {products.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      )}
      {/* VISA FILTRERADE PRODUKTER */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6">
        {category.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            size={productSize}
          />
        ))}
      </div>

     

      
    </div>
  );
};

export default Products;
