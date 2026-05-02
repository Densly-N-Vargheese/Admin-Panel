import React from 'react'


import { FaPeopleGroup } from "react-icons/fa6";
import { GrUserManager } from "react-icons/gr";
import { GrUserFemale } from "react-icons/gr";
import { FaUserCheck } from "react-icons/fa";
import { FaUserAltSlash } from "react-icons/fa";
import { GiTeamDowngrade } from "react-icons/gi";

const EmployeeDetails = () => {
  

  const stats = [
    { title: "Total Employees", value: 50, icons:< FaPeopleGroup size={25} color={'rgb(27 179 148)'}/>},
    { title: "Male", value: 30, icons:<GrUserManager size={25} color={'rgb(27 179 148)'}/>},
    { title: "Female", value: 20,icons:<GrUserFemale size={25} color={'rgb(27 179 148)'}/>},
    { title: "Active", value: 45, icons:<FaUserCheck size={25} color={'rgb(27 179 148)'}/>},
    { title: "Inactive", value: 5, icons:<FaUserAltSlash size={25} color={'rgb(27 179 148)'}/>},
    { title: "Departments", value: 6 ,icons:<GiTeamDowngrade size={25} color={'rgb(27 179 148)'}/>}
  ];

  const recentEmployees = [
    { id: 1, name: "John Doe", role: "Developer" },
    { id: 2, name: "Sara Ali", role: "Designer" },
    { id: 3, name: "Arun Kumar", role: "Manager" },
  ];

  return (
    <div className="space-y-6 my-28">
      
    
      <div className="grid grid-cols-1  md:grid-cols-3 gap-5">
        {stats.map((item, i) => (
          <div
            key={i}
            className="p-5 bg-blue-100 dark:bg-slate-400 shadow rounded-xl border flex justify-between"
          >
            <div>
            <h3 className="text-gray-500 text-sm dark:text-textLight">{item.title}</h3>
            <p className="text-2xl font-bold text-buttonBg  dark:text-textLight">
              {item.value}
            </p>
            </div>
            <div className='bg-white p-5 text-center rounded-full  '>{item.icons}</div>
          </div>
        ))}
      </div>

      
      <div className="bg-white dark:bg-gray-300 shadow rounded-xl p-5 border">
        <h2 className="text-lg font-semibold mb-4">
          Recent Employees
        </h2>

        <table className="w-full  text-buttonBg text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Name</th>
              <th className="py-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {recentEmployees.map((emp) => (
              <tr key={emp.id} className="border-b ">
                <td className="py-2">{emp.name}</td>
                <td className="py-2">{emp.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};


  
  


export default EmployeeDetails
