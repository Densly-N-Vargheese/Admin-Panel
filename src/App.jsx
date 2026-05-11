import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

// import "react-toastify/dist/ReactToastify.css";

// import Admin from './pages/Admin';
import Login from './pages/Login';
import Forget from './pages/Forget'
import Sidebar from './pages/Sidebar';
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/Layout";
import Preloader from "./pages/preloader";
import Employees from "./pages/Employees"
import Attendance from "./pages/Attendance";
import Designation from "./pages/Designation";
import Checkin from "./pages/Checkin";
import EmployeeDetails from './pages/EmployeeDetails';
import EmployeeList from "./pages/EmployeeList";
import AttendanceList from "./pages/attendanceList";


function App() {
 const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader/>;
  }

  return (
    <>
    
    <Routes>
       <Route path="/" element={<Login />} />
       <Route path="/forget" element={<Forget />} />
       <Route path="/main" element={<Layout />}>
       <Route index element={<Dashboard />} />
       {/* <Route path='admin' element ={<Admin/>}/> */}

         <Route path="employees" element={<Employees />}> 
         <Route index element={<EmployeeDetails/>}/>
         <Route path ='list' element= {<EmployeeList/>}/>
         <Route path='designation' element= {<Designation/>}/>
        </Route>
       <Route path="attendance" element={<Attendance />} > 
       <Route index element={<AttendanceList/>}/>
       <Route path='checkin' element= {<Checkin/>}/>
       </Route>
       </Route>
    </Routes>

      <ToastContainer/>
    </>
  );
}

export default App;
