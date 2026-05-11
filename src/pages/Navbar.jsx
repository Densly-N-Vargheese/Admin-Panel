import React from 'react'
import { useState , useEffect } from 'react';
import {replace, useLocation, useNavigate} from 'react-router-dom';

import { IoMoonOutline } from "react-icons/io5";
import { LuSun } from "react-icons/lu";
import { GoScreenFull } from "react-icons/go";
import { IoLogOutOutline } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa6";

const Navbar = () => {
const [darkMode, setDarkMode] = useState(false);
const [isFull, setIsFull] = useState(false);
const [open, setOpen] = useState(false);

        const navigate = useNavigate();
       const location = useLocation();
       const user = location.state|| JSON.parse(localStorage.getItem("user"));;

 useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFull(true);
    } else {
      document.exitFullscreen(); 
      setIsFull(false);
    }

  };
  const handleLogout = () => {
  localStorage.removeItem("userId"); 
  navigate('/',{replace:true}); 
};

  return (
    <div className=' dark:text-white'>
      <ul className='flex  justify-between absolute right-1 gap-10 m-5 dark:text-white'>
        <li className='h-10 w-10 p-1 hover:border hover:border-white'><button onClick={() => setDarkMode(!darkMode)}>{darkMode ? <LuSun size={30} color='#ffffff'/> : <IoMoonOutline size={30} />}</button></li>
        <li className='h-10 w-10 p-1 hover:border hover:border-white'><button onClick={toggleFullscreen} ><GoScreenFull size={30}/></button></li>
      

      
        <li className="relative">

        
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center  dark:bg-slate-600 gap-4 cursor-pointer bg-white px-4 py-2 rounded-xl shadow"
          >
            <img
              src={user?.image}
              alt="user"
              className="w-10 h-10 rounded-full object-cover"
            />

            <div className='md:block hidden'>
              <p className="font-medium">{user?.name || "No user"}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>

            <FaAngleDown />
          </div>

        
          {open && (
            <div className="absolute dark:bg-slate-600 right-0 mt-3 w-72 bg-white rounded-2xl shadow-lg border p-2 z-50">

              
              <div className="flex items-center gap-3 p-3">
                <img
                  src={user?.image}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div >
                  <p className="font-semibold">{user?.name}</p>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                </div>
              </div>

              <hr />

              
              <div className="p-2">

                

                <div
                  onClick={handleLogout}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer  dark:hover:text-black"
                >
                  <IoLogOutOutline className="mt-1 text-red-500" />
                  <div>
                    <p className="font-medium">Sign Out</p>
                    <p className="text-sm text-gray-500">
                      Leave the dashboard
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

        </li>


      </ul>



    </div>
  );
}


export default Navbar;

