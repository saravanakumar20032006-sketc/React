import React, { useEffect, useState } from 'react'

const useFetchProductData = () => {

   const [ProductData, setProductData] = useState([]);
   const [isloading, setIsloading] = useState(false);
  
  const fetchProductData = async () => {
    setIsloading(true);
    const data = await fetch("https://dummyjson.com/products");
    const res = await data.json();
    setProductData(res.products);
    setIsloading(false);
    };

    
    useEffect(() => {
      fetchProductData();
    }, []);

    console.log(ProductData);
  return { ProductData, isloading};
}

export default useFetchProductData;