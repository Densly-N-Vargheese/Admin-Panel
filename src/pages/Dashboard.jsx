import React from 'react'
import {useNavigate} from 'react-router-dom';

import { IoPeopleSharp } from "react-icons/io5";
import { GoProjectSymlink } from "react-icons/go";
import { GrUserManager } from "react-icons/gr";
import { GrUserFemale } from "react-icons/gr";
import { FaPeopleRoof } from "react-icons/fa6";
import { FaArrowsDownToPeople } from "react-icons/fa6";


function Dashboard() {
   const totalProjects = 20;
  const totalEmployees = 45;
  const maleCount = 28;
  const femaleCount = 17;
  const departments = 6;
  const positions = 10;

  const cards = [
      {
      icons:<IoPeopleSharp size={25} color={'rgb(27 179 148)'}/>,
      label:'Number Of Employees',
      value:'45'
      },

       {
      icons:< GoProjectSymlink size={20} color={'rgb(27 179 148)'}/>,
      label:'Number of Projects',
      value:'20'
      },
       {
      icons:<GrUserManager size={25} color={'rgb(27 179 148)'}/>,
      label:'Number of Males',
      value:'28'
      },

       {
      icons:<GrUserFemale size={25} color={'rgb(27 179 148)'}/>,
      label:'Number of Females',
      value:'17'
      },

       {
      icons:<FaPeopleRoof size={25} color={'rgb(27 179 148)'}/>,
      label:'Number of Departments',
      value:'6'
      },

       {
      icons:<FaArrowsDownToPeople size={25} color={'rgb(27 179 148)'}/>,
      label:'Number of Positions',
      value:'10'
      }

      ]

const Card = ({ title, value, icons }) => {
  return (
    
    <div className=" bg-slate-100  p-5 flex text-buttonBg justify-between rounded-lg shadow hover:shadow-lg transition">
        <div className=' p-5 color-iconColor bg-blue-100'> {icons}</div>
       <div>
      <h2 className="text-gray-500">{title}</h2>
      <p className={`text-2xl font-bold flex justify-between`}>
       {value}
      </p>
       </div>
    </div>
  );
};



  return (
    <div className=''>
    
  <div className="space-y-6 py-20">


    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
      
      {cards.map((item, index) => (
        <Card
          key={index}
          title={item.label}
          value={item.value}
          icons={item.icons}
        />
      ))}

    </div>

  </div>
    </div>
  )
}

export default Dashboard
