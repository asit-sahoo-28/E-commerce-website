// import React from 'react'
// import "./Breadcrums.css";
// import arrow_icon from "../Assets/breadcrum_arrow.png";
// const Breadcrums = (props) => {
//     const {product}=props;
//   return (
//     <div className='breadcrums'>
//         HOME <img src={arrow_icon} alt="" />ShOP <img src={arrow_icon} alt="" />{product.category} <img src={arrow_icon} alt="" />{product.name}

//     </div>
//   )
// }

// export default Breadcrums


import React from 'react';
import './Breadcrums.css';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrums = (props) => {
  const { product } = props;

  return (
    <div className='breadcrums'>
      HOME <img src={arrow_icon} alt="" /> SHOP
      {product?.category && (
        <>
          <img src={arrow_icon} alt="" /> {product.category}
        </>
      )}
      {product?.name && (
        <>
          <img src={arrow_icon} alt="" /> {product.name}
        </>
      )}
    </div>
  );
};

export default Breadcrums;
