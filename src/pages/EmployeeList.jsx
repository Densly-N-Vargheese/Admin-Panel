import React, { useState, useEffect } from "react";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  
const [page, setPage] = useState(1);
const limit = 6;

  const getEmployees = async () => {
    try {
      const res = await fetch("http://localhost:3000/employees");

      if (!res.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  const filtered = employees.filter((emp) =>
    (emp.name||"").toLowerCase().includes(search.toLowerCase())
  );

  const start = (page-1)*limit;
  const currentData = filtered.slice(start,start+limit)

useEffect(()=>{
  setPage(1)
},[search])

  const getImage = (img) => {
    return img
      ? img
      : "https://via.placeholder.com/150"; 
  };

  return (
    <div className="p-5 space-y-5 my-20">

    
      <div className="flex justify-between items-center flex-wrap gap-3">

        <div className="flex gap-3">
          <button
            onClick={() => setView("grid")}
            className={`px-4 py-2 rounded ${
              view === "grid" ? "bg-buttonBg text-white" : "bg-gray-200"
            }`}
          >
            Grid View
          </button>

          <button
            onClick={() => setView("list")}
            className={`px-4 py-2 rounded ${
              view === "list" ? "bg-buttonBg text-white" : "bg-gray-200"
            }`}
          >
            List View
          </button>
        </div>

        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border rounded w-full md:w-1/3 focus:outline-none"
        />
      </div>

      
      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {currentData.map((emp) => (
            <div
              key={emp.id}
              className="bg-white  dark:bg-gray-600 dark:text-white shadow rounded-xl p-5 text-center border"
            >
              <img
                src={getImage(emp.image)}
                alt={emp.name}
                className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
              />

              <h2 className="font-semibold">{emp.name}</h2>
              <p className="text-gray-500 dark:text-gray-300">{emp.position}</p>
              <p className="text-sm text-gray-400 dark:text-gray-200">{emp.department}</p>
            </div>
          ))}
        </div>
      )}
      {view === "list" && (
        <div className="bg-white dark:bg-slate-800 dark:text-bg-white shadow rounded-xl border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-100 dark:text-bg-black">
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3">Role</th>
                <th className="p-3">Department</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((emp) => (
                <tr key={emp.id} className="border-b  dark:text-white ">
                  <td className="p-3">
                    <img
                      src={getImage(emp.image)}
                      alt={emp.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </td>

                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.position}</td>
                  <td className="p-3">{emp.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex justify-center gap-4 mt-5">
  <button
    onClick={() => setPage(page - 1)}
    disabled={page === 1}
    className="px-3 py-1 bg-gray-200 rounded"
  >
    Prev
  </button>

  <span className="dark:text-white">Page {page}</span>

  <button
    onClick={() => setPage(page + 1)}
    disabled={start + limit >= filtered.length}
    className="px-3 py-1 bg-gray-200 rounded"
  >
    Next
  </button>
</div>

    </div>
  );
};

export default EmployeeList;