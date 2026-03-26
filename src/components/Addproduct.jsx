import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {

  const [productName,setProductName]=useState("")
  const [productDescription,setProductDescription]=useState("")
  const [productCost,setProductCost]=useState("")
  const [productPhoto,setProductPhoto]=useState("")
 
  // 3 states
  const[loading,setLoading]=useState("")
  const[Success,setSucccess]=useState("")
  const[error,setError]=useState("")

  // create the function to handle submit
  const handleSubmit=async(e)=>{
    e.preventDefault()

    // Set loading
    setLoading("please wait...")

    // create formdata
    const formdata=new FormData()
    formdata.append("product_name",productName)
    formdata.append("product_description",productDescription)
    formdata.append("product_cost",productCost)
    formdata.append("product_photo",productPhoto)


    try {
      const response=await axios.post("https://mambabill.alwaysdata.net/api/add_product",formdata)

      setLoading("")
      setError("")
      setSucccess(response.data.message)

      // reset input fields
      setProductName("")
      setProductDescription("")
      setProductCost("")
      setProductPhoto("")

      console.log(response)
    } catch (error) {
      setLoading("")
      setSucccess("")
      setError(error.message)
    }

  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className='col-md-6  p-4'>

        <form action="" onSubmit={handleSubmit}>
          <h2>Upload Products</h2>
    
          <h2 className="text-warning">{loading}</h2>
          <h2 className="text-success">{Success}</h2>
          <h2 className="text-danger">{error}</h2>

          <input type="text" placeholder='Enter Product Name' className='form-control' required onChange={(e)=>setProductName(e.target.value)}/><br />
          <textarea name="" id="" placeholder='Describe your product' className='w-100'required onChange={(e)=>setProductDescription(e.target.value)} ></textarea><br /><br />
          <input type="number" className='form-control' onChange={(e)=>setProductCost(e.target.value)} required accept='images/*'/><br />
          <input type="file"  className='form-control'onChange={(e)=>setProductPhoto(e.target.files[0])} required/><br />
          <input type="submit" className='btn btn-primary w-100' value={"upload product"} />
          
        </form>

      </div>
   
    </div>
  )
}

export default Addproduct
