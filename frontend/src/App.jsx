import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { getProducts } from './api/productApi';

const App = () => {
  const [products,setProducts] = useState([]);

  useEffect(()=>{
    getProducts({ keyword: "iphone"})
    .then(res=> setProducts(res.data));
  },[]);
  return (
    <>
      {products.map(p=>(
        <div key={p._id}>
          <h1>products</h1>
          <h3>{p.name}</h3>
          <h3>{p.price}</h3>
          <h3>{p.category}</h3>
        </div>
      ))}
    </>
  )
}

export default App
