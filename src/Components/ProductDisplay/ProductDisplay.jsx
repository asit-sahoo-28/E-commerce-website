// import React, { useContext } from 'react'
// import "./ProductDisplay.css";
// import start_icon from "../Assets/star_icon.png"
// import star_dull_icon from "../Assets/star_dull_icon.png"
// import { ShopContext } from '../../Context/ShopeContext';
// const ProductDisplay = (props) => {
//     const {product}=props;
// const { addToCart } = useContext(ShopContext);


//   return (
//     <div className='productdiplay'>
//         <div className="productdisplay-left">
//    <div className="productdisplay-image-list">
//       <img src={product.image} alt="" />
//       <img src={product.image} alt="" />
//       <img src={product.image} alt="" />
//       <img src={product.image} alt="" />
//    </div>
//    <div className="productdisplay-img">
//     <img className='productdisplay-main-img' src={product.image} alt="" />
//    </div>
//         </div>
//           <div className="productdisplay-right">
//             <h1>{product.name}</h1>
//             <div className="productdisplay-right-star">
//                 <img src={start_icon} alt="" />
//                  <img src={start_icon} alt="" />
//                   <img src={start_icon} alt="" />
//                    <img src={start_icon} alt="" />
//                     <img src={star_dull_icon} alt="" />
//             <p>(122)</p>
                     
//             </div>
//             <div className="productdisplay-right-price">
//                 <div className="productdisplay-right-old">
//                     ${product.old_price}
//                 </div>
//                 <div className="productdisplay-right-new">
//                     ${product.new_price}
//                 </div>
//             </div>
//             <div className="productdisply-rightdescription">
//                 Soft, breathable, and lightweight – this 100% cotton T-shirt is your go-to for daily wear. Designed with a regular fit and classic crew neck, it pairs perfectly with jeans, joggers, or shorts. Durable, easy to wash, and available in multiple colors.
//             </div>
//             <div className="productdisplay-right-size">
//                 <h1>Select Size</h1>
//                 <div className="productdisplay-right-sizes">
//                     <div>S</div>
//                     <div>M</div>
//                     <div>L</div>
//                     <div>XL</div>
//                     <div>XXl</div>
//                 </div>
//                 <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
//                 <p className='productdisplay-right-category'> <span>Category : <span>Women, T-Shirt,Crop Top</span> </span> </p>
//                  <p className='productdisplay-right-category'> <span>Tags : <span>Modern, Latest</span> </span> </p>

//             </div>
//         </div>


//     </div>
//   )
// }

// export default ProductDisplay












import React, { useContext } from 'react';
import './ProductDisplay.css';
import start_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopeContext';

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  if (!product) {
    return <p>Loading product details...</p>;
  }

  return (
    <div className='productdiplay'>
      <div className='productdisplay-left'>
        <div className='productdisplay-image-list'>
          {[...Array(4)].map((_, i) => (
            <img key={i} src={product.image} alt={`Product view ${i + 1}`} />
          ))}
        </div>
        <div className='productdisplay-img'>
          <img className='productdisplay-main-img' src={product.image} alt={product.name} />
        </div>
      </div>

      <div className='productdisplay-right'>
        <h1>{product.name}</h1>
        <div className='productdisplay-right-star'>
          {[...Array(4)].map((_, i) => (
            <img key={i} src={start_icon} alt='star' />
          ))}
          <img src={star_dull_icon} alt='star dull' />
          <p>(122)</p>
        </div>

        <div className='productdisplay-right-price'>
          <div className='productdisplay-right-old'>${product.old_price}</div>
          <div className='productdisplay-right-new'>${product.new_price}</div>
        </div>

        <div className='productdisply-rightdescription'>
          Soft, breathable, and lightweight – this 100% cotton T-shirt is your go-to for daily wear...
        </div>

        <div className='productdisplay-right-size'>
          <h1>Select Size</h1>
          <div className='productdisplay-right-sizes'>
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <div key={size}>{size}</div>
            ))}
          </div>
          <button onClick={() => addToCart(product.id)}>ADD TO CART</button>
          <p className='productdisplay-right-category'>
            <span>Category: <span>{product.category || 'Women, T-Shirt, Crop Top'}</span></span>
          </p>
          <p className='productdisplay-right-category'>
            <span>Tags: <span>{product.tags || 'Modern, Latest'}</span></span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
