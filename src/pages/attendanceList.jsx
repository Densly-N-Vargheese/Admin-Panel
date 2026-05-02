import React from 'react';
        import{ useEffect, useState } from "react";


const AttendanceList = () => {
 
    



  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);


  const getAttendance = async () => {
    try {
      const res = await fetch("http://localhost:3000/attendance");
      const data = await res.json();
      setAttendance(data);
    } catch (err) {
      console.error("Error fetching attendance:", err);
    }
  };
  const getEmployees = async () => {
    try {
      const res = await fetch("http://localhost:3000/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  
  const loadData = async () => {
    setLoading(true);
    await Promise.all([getAttendance(), getEmployees()]);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  },[]);

  const getEmployeeName = (id) => {
    const emp = employees.find((e) => e.id === id);
    return emp ? emp.name : "Unknown";
  };

  return (
    <div className="p-6 my-10">

      <h1 className="text-2xl font-bold mb-5 dark:text-textLight">
        Attendance Report
      </h1>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="bg-white shadow rounded-xl border overflow-hidden">

          <table className="w-full text-left">

            <thead>
              <tr className="bg-gray-100 dark:bg-gray-600 dark:text-white border-b">
                <th className="p-3">Employee</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((att) => (
                <tr key={att.id} className="border-b dark:bg-gray-200">

                 
                  <td className="p-3 font-medium">
                    {getEmployeeName(att.employeeId)}
                  </td>

                  <td className="p-3 text-gray-600">
                    {att.date}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-2 rounded font-bold  text-buttonBg text-sm ${
                        att.status === "Present"
                          ? " bg-green-300  hover:bg-green-600 hover:text-white"
                          : "bg-red-300 hover:bg-red-600"
                      }`}
                    >
                      {att.status}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}
    </div>
  );
};


export default AttendanceList
