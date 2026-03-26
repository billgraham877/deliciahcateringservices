import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Getproduct() {
  
const navigate=useNavigate()
  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")

  const getproduct=async()=>{
    
    setLoading("please wait we are retriving the products...")

    try {
      const response=await axios.get("https://mambabill.alwaysdata.net/api/get_product")
      setLoading("")
      setProducts(response.data)
    } catch (error) {
      setError(error.message)
      setLoading("")
      
    }

  }

 

 
  


    




  useEffect(()=>{
    getproduct()
},[])

const imgurl="https://mambabill.alwaysdata.net/static/images/"
  return (
    <div className='row'>
      <h3 className='mt-3'>Available products</h3>

       <section className='row'> 
  <div className="class col-md-12">
    <div className='carousel slide' data-bs-ride="carousel" id='mycarousel'>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="" alt="slide" />
        </div>

        <div className="carousel-item">
          <img src="/image/rest1.jpg " alt="slide 2" className='width-50px h-50px' />
        </div>


        <div className="carousel-item">
          <img src="/image/rest2.jpg " alt="slide 3" className='w'  />
        </div>


        <div className="carousel-item">
          <img src="" alt="slide 4" />
        </div>


        <div className="carousel-item">
          <img src="" alt="slide 5" />
        </div>
   </div>
   <a href="#mycarousel" className='carousel-control-prev'
   data-bs-slide="prev">
    <span className="carousel-control-prev-icon bg-danger"></span>
   </a>
   <a href="#mycarousel" className='carousel-control-next'
   data-bs-slide="next">
    <span className="carousel-control-next-icon bg-danger"></span>
   </a>

    </div>
  </div>
  </section>
  <br />
      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-danger">{error}</h2>

    {/* {map over products and display} */}
    {products.map((product)=>(
      <div className="col-md-3 justify-content-center mt-3">
        <div className="card shadow card-margin ">
          <img src={imgurl+product.product_photo} alt="" height={"200px"} className='p-2' />
          <div className="card-body">

            {/* {elements to display} */}
            <h3 className="mt-3">{product.product_name}</h3>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <button className='btn btn-dark w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase now</button>
          </div>
        </div>
          </div>
          

          

        ))}
        <footer>
           <section className="row bg-danger text-white p-4">
    <div className="col-md-4 text-center">
      <h4>About us</h4>
      <p>we are located along wayaki way in naroibi as our main branch. Other branches are along Nakuru town, Naivasha,Eldoret and Kiambu.We offer the best catering services and hospitality we are open from monday to Sunday</p>
      YOU'RE WELCOME!
    </div>

    <div class="col-md-4">
            <h4 class="text-center">For any enquiries</h4>
            <input type="email" placeholder='enter your email' className='form-control'/><br />
            <input type="phone" placeholder='enter your phone number' className='form-control' /><br />
            <textarea name="" id="" placeholder='You can leave a comment' className='form-control'></textarea><br />
            <button className='btn btn-outline-success form-control' >send a message</button>
      </div>

       <div class="col-md-4">
            <h4 class="text-center">stay connected</h4>
            <a href="https://facebook.com"></a>

            <img src="/image/fb.png" alt="" />
            <a href="https://instagram.com">
            <img src="/image/in.png" alt="" />
            </a>

            <a href="https://x.com">
            <img src="/image/x.png" alt="" />
            </a>
            <p className='text-dark'>YOU CAN ALSO REACH US THROUGH OUR SOCIAL MEDIA PLATFORMS</p>
            </div>
    
  </section>
        </footer>
    
    </div>
  )
  
}


export default Getproduct
