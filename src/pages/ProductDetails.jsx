import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../components/ShopContextProvider';
import Card from './Card';

const ProductDetails = () => {
    const { products } = useContext(ShopContext);
    const { id } = useParams();
    const { addToCart } = useContext(ShopContext);



    const [currentProduct, setCurrentProduct] = useState([]);
    const [changeImg, setChangeImg] = useState();
    const [selectedSize, setSelectedSize] = useState("");



    useEffect(() => {
        if (!products) return;

        const product = products.filter(item => item._id === id);
        setCurrentProduct(product);

        setChangeImg(product[0].image[0]);

    }, [products, id]);



    return (
        <div>
            {currentProduct.map(item => (
                <div key={item._id} className="flex flex-col md:flex-row w-full">

                    <div className="md:w-[50%]">
                        <img className='w-full' src={changeImg} alt="" />
                    </div>

                    <div className="md:w-1/2 flex flex-col md:flex-row justify-center">
                        <div className='flex flex-col mt-[25px] gap-10 md:w-[50%]'>
                            <div>
                                <p>{item.name}</p>
                                <p className='font-bold'>{item.price} kr</p>
                            </div>

                            <div className='flex gap-4'>
                                <img
                                    onClick={() => setChangeImg(item.image[1])}
                                    className='h-[200px] cursor-pointer'
                                    src={item.image[1]}
                                    alt=""
                                />
                                <img
                                    onClick={() => setChangeImg(item.image[2])}
                                    className='h-[200px] cursor-pointer'
                                    src={item.image[2]}
                                    alt=""
                                />
                            </div>

                            <div>
                                <ul role="radiogroup" className="flex mt-10">
                                    <li
                                        role="radio"
                                        tabIndex={0}
                                        aria-checked={selectedSize === item.sizes[0]}
                                        className={`border border-gray-300 p-4 cursor-pointer ${selectedSize === item.sizes[0] ? "bg-gray-300" : ""}`}
                                        onClick={() => setSelectedSize(item.sizes[0])}
                                    >
                                        {item.sizes[0]}
                                    </li>

                                    <li
                                        role="radio"
                                        tabIndex={0}
                                        aria-checked={selectedSize === item.sizes[1]}
                                        className={`border border-gray-300 p-4 cursor-pointer ${selectedSize === item.sizes[1] ? "bg-gray-300" : ""}`}
                                        onClick={() => setSelectedSize(item.sizes[1])}
                                    >
                                        {item.sizes[1]}
                                    </li>

                                    <li
                                        role="radio"
                                        tabIndex={0}
                                        aria-checked={selectedSize === item.sizes[2]}
                                        className={`border border-gray-300 p-4 cursor-pointer ${selectedSize === item.sizes[2] ? "bg-gray-300" : ""}`}
                                        onClick={() => setSelectedSize(item.sizes[2])}
                                    >
                                        {item.sizes[2]}
                                    </li>
                                </ul>

                            </div>


                            <div className="relative">
                                <button
                                    onClick={() => addToCart(item, selectedSize)}
                                    disabled={selectedSize === ""}
                                    className={`p-4 w-full cursor-pointer ${selectedSize === ""
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-black text-white"
                                        }`}
                                >
                                    Lägg Till
                                </button>

                                {selectedSize === "" && (
                                    <div className="absolute left-0 top-full mt-2 w-max bg-black text-white p-2 rounded text-sm">
                                        Välj en storlek först
                                    </div>
                                )}
                            </div>



                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductDetails;
