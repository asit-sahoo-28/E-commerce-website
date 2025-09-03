import React from 'react'
import "./RelativeProducts.css";
import data_produtct from "../Assets/data"
import Item from "../Item/Item"
const RelativeProducts = () => {
  return (
    <div className='relativeproducts'>
        <h1>Related Products</h1>
        <hr />
        <div className="relatedproducts-items">
           {data_produtct.map((item,i)=>{
            return <Item  key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price}  old_price={item.old_price}/>
           })}
        </div>
    </div>
  )
}

export default RelativeProducts