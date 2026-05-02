import React from 'react'
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import { toast } from "react-toastify";
import { format, addDays, subDays } from "date-fns";



import Logo from '../images/logo-dark-full (1).png';
import Background from '../images/Main_bg.jpg';

const Forget = () => {

const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [currentDate, setCurrentDate] = useState(new Date());
        const navigate = useNavigate();

        const handleReset = async (e) => {
         e.preventDefault();
          try {
   
   if (!email || !newPassword || !confirmPassword) {
  toast.error("All fields are required ");
  return;
}
 if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match ");
      return;
    }

    const res = await fetch("http://localhost:3000/users");
    const users = await res.json();

    const user = users.find(
      (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
    );

    if (!user) {
      toast.error("User not found ");
      return;
    }

    
    await fetch(`http://localhost:3000/users/${user.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        password: newPassword
      })
    });

    toast.success("Password updated ✅");

    navigate("/");
  } catch (err) {
    console.log(err);
    toast.error("Something went wrong ❌");
  }
};

  return (
    
          <div style={{
        backgroundImage: `url(${Background})`,
        height: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        
      }}><br></br>
      <form onSubmit={handleReset}>
      <div className="py-5 md:w-1/2 bg-auth_bg text-center place-self-center border md:px-24 border-white dark:text-white  leading-10"  >
         <img src={Logo} className='place-self-center my-3' alt='img'></img>
         <h1 className='text-4xl font-semibold my-3'>Forget Password?</h1>
         <p className='text-sm my-3'>Please! Enter the details to reset your password.</p>
         <hr className='p-5'></hr>
     
    <div className="flex flex-col gap-4 w-full text-blue-800">
    <input  onChange={(e)=>setEmail(e.target.value)} id="email" type="email" name="email" className="email px-2 border md:w-100 w-full  decoration focus:outline-none" placeholder="✉ Email ID"/>
 <input onChange={(e)=>setNewPassword(e.target.value)} id="newpassword" type="password" name="newpassword" className="newPassword px-2  border md:w-100 w-full focus:outline-none" placeholder="🔒︎ Enter New Password"/>
 <input onChange={(e)=>setConfirmPassword(e.target.value)} id="confirmpassword" type="password" name="confirmpassword" className="confirmPassword px-2  border md:w-100 w-full focus:outline-none" placeholder="🔒︎ Confirm New Password"/>
 </div>
 <div className='w-full my-5' >
 
 {/* <button className="loginbtn font-bold border w-full cursor-pointer bg-buttonBg text-white">CONFIRM</button> */}
 <button type="submit" className="loginbtn font-bold border w-full cursor-pointer bg-buttonBg text-white">CONFIRM</button>
</div>
<p id="message" className=' '><button className=' hover:font-bold cursor-pointer' onClick={() => navigate("/")}>Cancel</button></p>
<div className='flex text-xs gap-3 justify-center pt-10 pb-2 text-textLight'>
    <p>© {format(currentDate, "yyyy")} Tasket. All Rights Reserved.</p>
    
</div>
<hr className='pb-5'></hr>
</div>
</form>
    </div>

    
  )
}

export default Forget
