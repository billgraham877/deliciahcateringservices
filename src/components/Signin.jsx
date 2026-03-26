import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
  const navigate=useNavigate()
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  // 3 state process
    const [loading,setLoading]=useState("")
    const [success,setsuccess]=useState("")
    const [error,setError]=useState("")

    const handleSubmit=async(e)=>{
      e.preventDefault()

      // set loading
      setLoading("please wait....")

      // formdata
      const formdata=new FormData()
      formdata.append("email",email)
      formdata.append("password",password)

     try {
      const response=await axios.post("https://paamajor.alwaysdata.net/api/signin",formdata)
      

      setLoading("")
      if (response.data.user){
        setError("")
        setsuccess(response.data.message)
        navigate("/getproduct")
      }
      else{
        setsuccess("")
        setError(response.data.message)
      }
     } catch (error) {
      setLoading("")
      setError(error.message)
     }
    }
    
  return (

   <div className="row justify-content-center mt-4">
    
    <div className="col-md-6 card shadow p-4">
      <form action="" onSubmit={handleSubmit}>
        <h2>Sign In</h2><br />

        {/* binding the 3 states */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>
        <h2></h2>
      <input type="email" placeholder='Email' className='form-control'onChange={(e)=>setEmail(e.target.value)} required/><br />
      <input type="password" placeholder='Password' className='form-control' onChange={(e)=>setPassword(e.target.value)} required/><br />
      <input type="submit" value={"sign in"} className='btn btn-primary w-100' /> <br />
    </form><br />
    <p>Don't have an account?<Link to={"/signup"}>sign up</Link></p>
    </div>
    
   </div>
  )
}

export default Signin
