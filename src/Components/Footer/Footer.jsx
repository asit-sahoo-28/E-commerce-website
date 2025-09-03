import React from 'react'
import "./Footer.css";
import footer_logo from "../Assets/logo_big.png"
import instagram_icons from "../Assets/instagram_icon.png"
import pintester_icon from "../Assets/pintester_icon.png"
import whatshap_icons from "../Assets/whatsapp_icon.png"
const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={footer_logo} alt="" />
            <p>SHOOPER</p>

        </div>
        <ul className="footer-link">
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>

        </ul>
        <div className="footer-social-icon">
            <div className="footer-icons-container">
                <img src={instagram_icons} alt="" />
            </div>
              <div className="footer-icons-container">
                <img src={pintester_icon} alt="" />
            </div>
              <div className="footer-icons-container">
                <img src={whatshap_icons} alt="" />
            </div>
        </div>
        <div className="footer-copyright">
            <hr />
            <p>Copyright @ 2025 - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer