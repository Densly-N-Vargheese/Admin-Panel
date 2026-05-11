import React from 'react'
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import { toast } from "react-toastify";
import Main from './Dashboard';
import { format, addDays, subDays } from "date-fns";


import Logo from '../images/logo-dark-full (1).png';
import Background from '../images/Main_bg.jpg';


const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
        const [currentDate, setCurrentDate] = useState(new Date());
    
        const navigate = useNavigate();
    

    const handleLogin = async (e) =>{
        e.preventDefault();
        try{
         console.log("Login clicked");

    const res = await fetch("http://localhost:3000/users");
 console.log("Fetched");   
    const users = await res.json();
console.log(users);
    const user = users.find(
        (u)=> 
         u.email.toLowerCase().trim() === email.toLowerCase().trim() &&
    u.password.trim() === password.trim()
     );
console.log("Matched user:", user);
    if (user) {
      toast.success("Login Successful");
       localStorage.setItem("user", JSON.stringify(user));
      navigate('/main',{replace:true},{state:{user}});
    } else {
      toast("Invalid Email or Password");
    }
  }
  catch(error){
    console.error("ERROR:", error);
    toast.error("Server not running ");
  }
  };

  return (
    <div style={{
        backgroundImage: `url(${Background})`,
        height: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        
      }}><br></br>
      <form onSubmit= {handleLogin}>
      <div className="py-5 md:w-1/2 bg-auth_bg text-center place-self-center border md:px-24 border-white dark:text-white  leading-10"  >
         <img src={Logo} className='place-self-center my-3' alt='img'></img>
         <h1 className='text-4xl font-semibold my-3'>Welcome Back!</h1>
         <p className='text-sm my-3'>Please! Enter your credentials to continue.</p>
         <hr className='p-5'></hr>
     
    <div className="flex flex-col gap-4 w-full text-blue-800">
    <input onChange={(e)=>setEmail(e.target.value)} id="email" type="email" name="email" className="email px-2 border md:w-100 w-full  decoration focus:outline-none" placeholder="✉ Email ID"/>
 <input onChange={(e)=>setPassword(e.target.value)} id="password" type="password" name="password" className="email px-2  border md:w-100 w-full focus:outline-none" placeholder="🔒︎ Password"/>
 </div>
 <div className='w-full' >
 <p onClick={() => navigate("/forget")} className=" forgetPass p-3 hover:font-bold cursor-pointer">Forget password?</p>
 <button type="submit" className="loginbtn font-bold border w-full cursor-pointer bg-buttonBg text-white">Login</button>
{/* <p className="p-5">Don't have an account? <span id="register" className="font-bold cursor-pointer">Register Here</span></p> */}
</div>

<div className='flex text-xs gap-3 justify-center pt-10 pb-2 text-textLight'>
    <p>© {format(currentDate, "yyyy")} Tasket. All Rights Reserved.</p>
   
</div>
<hr className='pb-5'></hr>
</div>
 </form>
    </div>
   
  )
}

export default Login





