import React from 'react'
import Logo from '../images/logo-dark-full (1).png'

const Preloader = () => {
  return (
    <div>
      <div className="bg-white h-screen w-100% flex justify-center my-60 gap-3 " id="preloader">
        <div>
    <img src={Logo} alt='logo' className=" z-100  bg-size-[100%] overflow-hidden "/>
    </div>
     <p className={`font-monoton text-6xl justify-around text-buttonBg`}>TASKET</p>
    
    </div>
    </div>
  )
}

export default Preloader
