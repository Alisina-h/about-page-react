import React, { useContext } from 'react';
import { ShopContext } from './ShopContextProvider';
import ProductItem from './ProductItem';
import Title from './Title';

const BestSellers = () => {
  const { products, searchTerm } = useContext(ShopContext);

  const bestSellers = products.filter(item => item.bestseller);

 


  return (
    <div className="my-10">
      <div className="text-center text-3xl py-8">
        <Title text1={'BEST'} text2={'SELLERS'} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur placeat consequatur unde saepe, debitis nulla voluptates necessitatibus hic cum iste.
        </p>
      </div>

                 {searchTerm.trim() == "" && (

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6">
          {bestSellers.map(item => (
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
     
    </div>
  );
};

export default BestSellers;
