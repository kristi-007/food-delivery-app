import React from 'react'
import './Appdownload.css';
import { assets } from '../../assets/assets';

const Appdownload = () => {
  return (
    <div className='app-download' id='app-download' >
        <p>For Better Experience Download <br />Tomato App</p>
        <div className="app-download-platforms">
            <img src={assets.appstore} alt="" />
            <img src={assets.playstore} alt="" />
        </div>
    </div>
  )
}

export default Appdownload