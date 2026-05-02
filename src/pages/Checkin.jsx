import React from 'react'
import { useEffect, useState } from "react";

const Checkin = () => {
  

  const [checkins, setCheckins] = useState([]);
  const [employees, setEmployees] = useState([]);

  const getEmployees = async () => {
    const res = await fetch("http://localhost:3000/employees");
    const data = await res.json();
    setEmployees(data);
  };

  const getCheckins = async () => {
    const res = await fetch("http://localhost:3000/checkins");
    const data = await res.json();
    console.log("CHECKINS:", data);
    setCheckins(data);
  };

  useEffect(() => {
    getEmployees();
    getCheckins();
  }, []);

  const getName = (id) => {
    const emp = employees.find((e) => e.id === id);
    return emp ? emp.name : "Unknown";
  };

  const convertToMinutes = (timeStr) => {
    if (!timeStr) return 0;

    const [time, period] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
  };

  const getStatus = (time) => {
    const checkTime = convertToMinutes(time);

    const punctual = convertToMinutes("10:00 AM");
    const okStart = convertToMinutes("10:00 AM");
    const okEnd = convertToMinutes("10:10 AM");

    if (checkTime < punctual) return "Punctual";
    if (checkTime >= okStart && checkTime <= okEnd) return "OK Time";
    return "Late";
  };

  const getColor = (status) => {
    if (status === "Punctual") return "text-green-600";
    if (status === "OK Time") return "text-orange-500";
    return "text-red-600";
  };

  return (
    <div className="p-6 dark:bg-slate-800 dark:text-white my-10">

      <h1 className="text-2xl font-bold mb-5">
        Check-in Status Report
      </h1>

      <div className="bg-white shadow rounded-xl border overflow-hidden">

        <table className="md:w-full text-left  dark:bg-textLight dark:text-black">

          <thead>
            <tr className="bg-gray-100 border-b  dark:bg-buttonBg dark:text-white">
              <th className="p-3">Employee</th>
              <th className="p-3">Date</th>
              <th className="p-3">Time</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {checkins.map((c) => {
              const status = getStatus(c.time);

              return (
                <tr key={c.id} className="border-b">

                  <td className="p-3 font-medium">
                    {getName(c.employeeId)}
                  </td>

                  <td className="p-3">{c.date}</td>

                  <td className="p-3">{c.time}</td>

                  <td className={`p-3 font-semibold ${getColor(status)}`}>
                    {status}
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>

      </div>
    </div>
  );
};



export default Checkin;
