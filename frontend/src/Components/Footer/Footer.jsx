import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets';
const Footer = () => {
  return (
    <div className='footer' id='footer' >
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo aliquam maiores dolorum et unde illum dicta labore exercitationem, neque accusamus quidem tempora fugit velit deleniti omnis molestias nesciunt adipisci animi?</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook} alt="" />
                    <img src={assets.twitter} alt="" />
                    <img src={assets.linkedin} alt="" />
                </div>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+35568993930</li>
                    <li>contact@gmail.com</li>
                </ul>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About US</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
        </div>
        <hr />
        <p className="footer-copyright">Copyright 2024  C Tomato.com All Right Reserved. </p>
    </div>
  )
}

export default Footer