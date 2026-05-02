import React, { useEffect } from 'react';
import {useRef, useState, useMemo} from 'react';

function Todo({AutoFocusInput}) {
  
  const inputRef = useRef(null);

   useEffect (()=>{
    if(inputRef.current){
    inputRef.current.focus();}
  },[]);

  const [items, setItems] = useState([]);

 const addItem = ()=>{
  if(input.trim() === "") 
    return;

  const newItem= {
  id:Date.now(), 
  text:input,
  completed:false
  }
  setItems ([...items,newItem]);
  setInput("");
 } ;

 const [input,setInput] = useState("");
 const handleInput = (e)=>{
  setInput(e.target.value)
 } 
  const deleteList = (id) =>{
  setItems (items.filter(item=> item.id!== id));
  
  };

  const toggleComplete = (id)=>{
    const updated = items.map((item)=>
    item.id === id? {...item,completed:!item.completed } : item

    );

  setItems(updated);
  };

   const [filter, setFilter] = useState("all");

const filteredItems = useMemo(()=>{
  console.log("Filtering");
   if (filter ==="completed"){
    return items.filter((item)=> item.completed);
  }

  if (filter ==="active"){
    return items.filter((item)=> !item.completed);
  }

  return items;
},[items,filter]);

const [darkMode, setDarkMode] = useState(false);

 useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);



  return (
    <div className=" justify-center bg-no-repeat dark:bg-gradient-to-b dark:from-black dark:to-gray-800  dark:text-white w-full min-h-screen">
      <br></br><button
          onClick={() => setDarkMode(!darkMode)}
          className="px-5 m-5 py-2 dark:bg-gray-500 font-bold border border-white hover:bg-gray-500 text-white rounded"
        >
          {darkMode ? "Light Mode 🔅" : "Dark Mode 🌙"}
        </button>
      
    <div className='flex justify-center'>
    <div className="bg-white dark:bg-gray-700 border border-white md:w-1/3 w-full mx-5 p-5 text-center shadow-2xl">
    <h1 className="text-xl font-bold text-center my-5">To Do List</h1>
    <input ref={inputRef} value={input} onChange={handleInput} type="text" id="task" className="w-1/2  border p-1 border-gray-300 md:mx-7 mx-3"/>
    <button onClick={addItem} id="add" className="border  text-white px-5 p-1 font-bold border-gray-300 bg-[#BDA6CE]">+</button>
    <p className='mt-5 text-gray-400'>Please check the completed task</p>
    <div className="mt-4 flex justify-center gap-3">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("active")}>Active</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>
    <ul  id="list" className=" mx-7 my-5">
      {filteredItems.map((item) =>(
    <li key={item.id} className='flex justify-around m-5'>
    
      <input type="checkbox" checked = {item.completed} onChange={()=>toggleComplete(item.id)}/> 
      <span
                  className={`ml-2 ${
                    item.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {item.text}
                </span> 
      
     <button onClick={()=> deleteList(item.id)}>🗑</button>
     </li>
    
      ))}
  
    </ul>
    </div>
    </div>
    </div>
  )
}

export default Todo
