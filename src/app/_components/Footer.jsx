import React from 'react'
import logo from '/public/footer-logo.webp';
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io";
import './Footer.scss'


function Footer() {
    return (
        <div className='main-containe'>
            <div className="footer">
                <div className='box-1'>
                    <img src={logo} alt="" />
                    <p>Shaping technology for the future</p>
                    <div className="social-icon">
                        <FaFacebook className='icon' />
                        <FaLinkedin className='icon' />
                        <FaInstagram className='icon' />
                        <ImCross className='icon' />
                        <IoLogoYoutube className='icon' />
                    </div>

                </div>
                <div className='services'>
                    <h6>Services</h6>
                    <ul>
                        <li>
                            <a href="#">Predictive Modelling</a>
                        </li>
                        <li>
                            <a href="#">Chat Gpt Integration</a>
                        </li>
                        <li>
                            <a href="#">Natural Lauging</a>
                        </li>
                        <li>
                            <a href="#">Processing</a>
                        </li>
                        <li>
                            <a href="#">Machine Learning</a>
                        </li>
                        <li>
                            <a href="#">Computer Vision</a>
                        </li>
                        <li>
                            <a href="#">Big Data Analytics</a>
                        </li>
                    </ul>
                </div>
                <div className='services get-touch'>
                    <h6>Get in Touch</h6>
                    <ul>
                        <li>
                            <a href="#">3748530985</a>
                        </li>
                        <li>
                            <a href="#">example@gamilcom</a>
                        </li>
                        <li>
                            <a href="#">United Arab Emirates</a>
                        </li>
                        <li>
                            <a href="#">Processing</a>
                        </li>
                        <li>
                            <a href="#">Pakistan</a>
                        </li>
                        <li>
                            <a href="#">United Kingdom</a>
                        </li>
                        <li>
                            <a href="#">United States</a>
                        </li>
                    </ul>
                </div>
                <div className='footer-input'>
                    <h6>Join Our Newsletter</h6>
                    <div className="input">
                    <input type="text" placeholder='Enter your email'/>
                    <button>Submit</button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Footer