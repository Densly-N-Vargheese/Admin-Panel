import React from 'react';
import { useEffect, useState } from "react";


const Destignation = () => {
 


  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);


  const getEmployees = async () => {
    try {
      const res = await fetch("http://localhost:3000/employees");

      if (!res.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await res.json();
      setEmployees(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching employees:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  
  const positionCount = employees.reduce((acc, emp) => {
    const position = emp.position;

    if (position) {
      acc[position] = (acc[position] || 0) + 1;
    }

    return acc;
  }, {});

  const positionStats = Object.entries(positionCount);

  return (
    <div className="p-6 my-10">

      
      <h1 className="text-2xl font-bold mb-6 dark:text-textLight">
        Employee Designation Overview
      </h1>

      
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <>
  
          <div className="grid grid-cols-1  md:grid-cols-3 gap-5">

            {positionStats.map(([position, count]) => (
              <div
                key={position}
                className="bg-white dark:bg-slate-600 shadow-md rounded-xl p-6 text-center border hover:shadow-lg transition"
              >
                <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {position}
                </h2>

                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {count}
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  Employees
                </p>
              </div>
            ))}

          </div>

        
          {positionStats.length === 0 && (
            <p className="text-gray-500 mt-5">
              No employee data found.
            </p>
          )}
        </>
      )}
    </div>
  );
};



export default Destignation

