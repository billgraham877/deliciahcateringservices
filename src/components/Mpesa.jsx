import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  const {product}=useLocation().state ||{}


  const [phone,setPhone]=useState("")
    const[message,setMessage]=useState("")
  const imgurl="https://paamajor.alwaysdata.net/static/images/"

  const handlesubmit=async(e)=>{
    e.preventDefault()

    setMessage("please wait we are processing your request...")

    const formdata=new FormData()
    formdata.append("phone",phone)
    formdata.append("amount",product.product_cost)

    const response=await axios.post("https://paamajor.alwaysdata.net/api/mpesa_payment",formdata)

    setMessage(response.data.message)
  }
  
  return (
    <div className='row justify-content-center'>
      <h2 className="text-success mt-3">Lipa na Mpesa</h2>
      <h2 className="text-success">{message}</h2>
      <div className="col-md-6">
        <div className="card shadow">
          <img src={imgurl+product.product_photo} alt="" className='p-4' />

          <div className="card-body">
            <h5 className="mt-3">{product.product_name}</h5>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">ksh{product.product_cost}</b><br /><br />

            <form action="" onSubmit={handlesubmit}>
              <input type="tel" placeholder='Enter phone number(254xxxxxxx)' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br />
              <button type='submit' className='btn btn-outline-dark w-100'>Make payment</button>
            </form>
          </div>
        </div>

      </div>
    
    </div>
  )
}

export default Mpesa
