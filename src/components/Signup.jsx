import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // deaclare the four states to hold the data
  const [username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[phone,setPhone]=useState("")

  // 3 states
  const [loading,setloading]=useState("")
  const [success,setsuccess]=useState("")
  const [error,setError]=useState("")
  

  // create function to handle submit
  const handlesubmit=async(e)=>{

    e.preventDefault()

    // set loading
    setloading("please wait...")

    //prepare your data
    const formData=new FormData()
    formData.append("username",username)
    formData.append("email",email)
    formData.append("password",password)
    formData.append("phone",phone)

    try {
      const response=await axios.post("https://mambabill.alwaysdata.net/api/signup",formData)

      setloading("")

      setsuccess(response.data.Message)
    } catch (error) {
      
      setloading("")
      setError(error.message)
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 p-4">
        <header className='app-header'>
        <h2>WELCOME</h2>
        </header>
        {/* bind the 3 states */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>

        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='Enter location' className='form-control' onChange={(e)=>setUsername(e.target.value)} required/><br />

          {/* input for email */}
          <input type="email" placeholder='Enter Email ' className='form-control' onChange={(e)=>setEmail(e.target.value)}required/> <br />
          <input type="password" placeholder='Enter amount ' className='form-control'  onChange={(e)=>setPassword(e.target.value)}required /><br />
          <input type="tel" placeholder='Enter phone' className='form-control' onChange={(e)=>setPhone(e.target.value)} required/><br />
          <input type="submit" value="ORDER" className='btn btn-outline-primary w-100' />
          
        </form><br />
        {/* link to sign in */}
      <p> Already entered your details? <Link to="/getproduct" className='text-decoration-none'>Getproduct</Link></p>
      </div>
      
    </div>
  )
}

export default Signup
