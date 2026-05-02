import React from 'react'
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Breadcrumbs from './BreadCrumb';

import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';




const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
      
      
const data = location.state || JSON.parse(localStorage.getItem("user") || "null");
const user = data?.user || data;

  return (
    <div className='flex'>
      <Sidebar/>
        <div >
      <Navbar/>
      

    </div>
      <div className='flex-1 p-5 bg-slate-200 dark:bg-gray-800'>
        <div>
        <Breadcrumbs />
        {children}

       </div>
       <Outlet />

      </div>


    </div>
  )
}

export default Layout;


