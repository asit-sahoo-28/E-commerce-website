import React, { useContext } from 'react'
import "./Carditems.css"
import {ShopContext} from "../../Context/ShopeContext"
import remove_icon from "../Assets/cart_cross_icon.png"


const Carditems = () => {
    const {getTotalCartAmount,all_product,cartItems,removeFromCart}=useContext(ShopContext);
  return (

    <div className='carditems'>
        <div className="carditems-format-main">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>    
        </div>
        <hr />
        {all_product.map((e)=>{
            if(cartItems[e.id]>0){

 return <div>
            <div className="carditems-format   carditems-format-main ">
            <img src={e.image} alt="" className='carticon-product-icon'/>
            <p>{e.name}</p>
            <p>&{e.new_price}</p>
            <button className='classitem-quantity'>{cartItems[e.id]}</button>
            <p>&{e.new_price*cartItems[e.id]}</p>
            <img className="cartitems-removeicons" src={remove_icon} onClick={()=>{removeFromCart(e.id)}} alt="" />
        </div>
        <hr />
        
    </div>
            }

        return null;
        })}
        <div className="cartitems-down">
            <div className="carditems-total">
                <h1>Cart Totals</h1>
                <div>
                    <div className="carditems-total-items">
                        <p>Subtotal</p>
                        <p>${getTotalCartAmount()}</p>
                    </div>
                    <hr />
                    <div className="carditems-total-items">
                        <p>Shipping Fee</p>
                        <p>Free</p>
                    </div>
                    <hr />
                    <div className="carditems-total-items">
                        <h3>Total</h3>
                        <h3>${getTotalCartAmount()}</h3>

                    </div>
                </div>
                <button>PROCEED TO CHECKOUT</button>

            </div>
            <div className="cartitem-prmocode">
                <p>If you have a promo code,Enter it here</p>
                <div className='cartiem-promobox'>
                    <input type="text" placeholder='promo code' />
                     <button>Submit</button>
                     
            </div>
           
            </div>
        </div>
    </div>
  )
}

export default Carditems