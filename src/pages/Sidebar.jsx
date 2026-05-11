import React from 'react'
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useLocation} from 'react-router-dom';
import { useEffect } from 'react';

import Logo from '../images/logo-dark-full (1).png';

import { MdMenuOpen } from "react-icons/md";
import { AiOutlineHome } from "react-icons/ai";
import { IoPeople } from "react-icons/io5";
import { MdOutlineChat } from "react-icons/md";
import { HiOutlineMail } from "react-icons/hi";
import { MdDateRange } from "react-icons/md";
import { FaListCheck } from "react-icons/fa6";
import { CiLock } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";

   

const menuItems = [
    {
    icons:<AiOutlineHome size={25}/>,
    label:'Dashboard',
    path:"/main"
    },
    {
    icons:<IoPeople size={25}/>,
    label:'Employees ⏷',
    icon : <FaAngleDown size={25}/>,
    path:'Employees',
    children:[
       {
        label:"Employee Details ",
        path: "/main/employees"
      },
      {
        label:"Employee List",
        path: "/main/employees/list"
      },
       {
        label:"Designation",
        path: "/main/employees/designation"
      }
    ]
    },
    {
    icons:<MdDateRange size={25}/>,
    label:'Attendance ⏷',
    icon : <FaAngleDown size={25}/>,
    path:'Attendance',
    children: [
     {

      label: "Attendance List",
      path: "/main/attendance"
     },
     {
      label: "Check-in Time",
      path: "/main/attendance/checkin"
    }
    ]
    },
    // {
    // icons:< FaListCheck size={25}/>,
    // label:'Todo'
    // },
    //  {
    // icons:<MdOutlineChat size={25}/>,
    // label:'Chat'
    // },
    //  {
    // icons:<HiOutlineMail size={25}/>,
    // label:'Email'
    // },
    
    // {
    // icons:<CiLock size={25}/>,
    // label:'Authentication'
    // },
    // {
    // icons:<IoSettingsOutline size={25}/>,
    // label:'Settings'
    // },
   
]

const Sidebar = () => {
    const location = useLocation();
    const [open,setOpen] = useState(true);
      const [openMenu, setOpenMenu] = useState(null);
      const [mobileOpen, setMobileOpen] = useState(false);
    const navigate = useNavigate();
    const isMobile = window.innerWidth <= 768;

    const storedUser = localStorage.getItem("user");
   const user = location.state|| JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
  if (location.pathname.includes("employees")) {
    setOpenMenu(1);
  }
}, [location]);

useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth <= 768) {
      setOpen(false); // or true if you want default open
    }
  };
  handleResize();
   window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

  return (
    
    <nav className={`shadow-md min-h-screen ${open? 'md:w-60 w-16' : 'w-16'}  bg-buttonBg p-2 flex flex-col transition-all duration-500`}>
      
      <div className={`px-3 py-2 h-20 flex justify-between`}>
       <div className='flex gap-2'>
        <img src={Logo} alt="logo" className={` h-7 ${open? 'md:w-8 w-0' : 'w-0'} `}/>
            <p className={`font-monoton ${open? 'md:block hidden' : 'hidden'} text-xl justify-around text-white`}>TASKET</p>
       
        </div>
         <MdMenuOpen size={30} onClick={()=>{if (window.innerWidth > 768) {setOpen(!open)} }}className=' cursor-pointer text-textLight' />
      </div>
      
      
      {/* <p className={`px-2 py-3 text-textLight ${open? 'block': 'hidden'} duration-500`}>MENU</p> */}
      <ul className='my-10  text-textLight'>
        {
        menuItems.map((item,index)=>(
         <div key = {index}>
            <li 
             onClick={() => {
  if (item.children) {
    setOpenMenu(openMenu === index ? null : index);
  } else {
    navigate(item.path);
  }
}}
             className={`px-3 py-2 text-textLight hover:bg-hoverBg hover:text-white relative group rounded-md duration-300 cursor-pointer flex gap-5
             ${location.pathname === item.path ? "bg-hoverBg text-white" :"text-textLight"} `}>
            <div>{item.icons}</div>
            <p className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${
             open ? 'md:opacity-100 opacity-0 md:w-auto w-0' : 'opacity-0 w-0'
             }`}>{item.label}</p> 
              <p className={`${(open?'md:hidden absolute' : 'absolute')} left-14 shadow-md bg-textLight text-buttonBg rounded-md
              opacity-0 overflow-hidden 
              group-hover:opacity-100 whitespace-nowrap
              group-hover:p-2
              `}>{item.label}</p>
            </li>
             {item.children && openMenu === index && (
        <div className={`
      ${open ? "ml-8 " : "absolute left-16 -mt-10 bg-buttonBg shadow-lg rounded-md p-2 z-50"}
    `}>
          {item.children.map((sub, i) => (
            <div
              key={i}
              onClick={() => navigate(sub.path)}
              className={`p-2 cursor-pointer text-textLight flex gap-2 rounded hover:bg-hoverBg ${
                location.pathname === sub.path ? "bg-hoverBg text-white" : ""
              }`}
            >
              <div> {sub.label}</div>
              <div className='text-textLight'>{sub.icon}</div>
            
            </div>
          ))}
        </div>
      )}
        </div>
        ))
          }
      </ul>
      {/* <div onClick={()=>navigate('/main/admin')} className={` flex gap-5 items-center my-30  px-3 py-2 text-textLight hover:bg-hoverBg hover:text-white rounded-md duration-300 cursor-pointer
             ${location.pathname === "/main/admin" ? "bg-hoverBg text-white" : "text-textLight hover:bg-hoverBg hover:text-white"}
        
        `}>
        <div>
        <FaRegUser size={25}/>
        </div>
        <div className=''>
            <p className={`${open? 'block': 'hidden' } duration-500`} >{user ? `${user.email} (${user.role})` : "No user"}</p>
        </div>
        
      </div> */}

    </nav>
  )
}

export default Sidebar
