import React, { useState } from 'react'
import  './App.css';

function App() {
  const[formData,setformData]=useState({
    name:"",
    email:""
  })
  const[list,setList]=useState([]);
  const handleSubmit=(e)=>{
    e.preventDefault();
    setformData({
      name:"",
      email:""
    })
    setList([...list,formData])
  

  }
  
  return (
    <>
    <h1>Form handling</h1>
    <form  onSubmit={handleSubmit}>
      Name:<input type="text" placeholder='Enter your name' value={formData.name} onChange={(e)=>setformData({...formData,name:e.target.value})}  required/>
      <br /> <br />
      Email:<input type="text"  placeholder='Enter your  Email' value={formData.email} onChange={(e)=>setformData({...formData,email:e.target.value})} required  />
      <br /> <br />
      <button>Submit</button>
    </form>
    <ul>
    {list.map((data,i)=>(
      <li key={i}>{data.name}--{data.email}</li>

    ))}
    </ul>
    </>
  )
}

export default App