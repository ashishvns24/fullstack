import React,{useState,useEffect} from "react";
import {useParams,useNavigate} from 'react-router-dom'

const UpdateProduct = () =>{
   const [name, setName] = React.useState('');
    const [price, setPrice] = React.useState('');
    const [category, setCategory] = React.useState('');
    const [company, setCompany] = React.useState('');
    const params = useParams();
    const navigate = useNavigate();
    
    useEffect(() =>{
    getProductDetails();
    },[])
    const getProductDetails = async () =>{
        let result = await fetch(`http://localhost:5000/product/${params.id}`)
        result = await result.json();
        setName(result.name);
        setPrice(result.price);
        setCompany(result.company);
        setCategory(result.category);
    }
    const updateProduct = async(e) =>{
        let result = await fetch(`http://localhost:5000/product/${params.id}`,{
            method:'Put',
            body:JSON.stringify({name,price,category,company}),
            headers:{
                'Content-Type':"application/json"
            }
        });
        result = await result.json()
        console.log(result);
        navigate('/')
    }
    return (
        <div className="signup-container">
      <form className="signup-form" onSubmit={updateProduct}>
        <div className="form-group">
          <label htmlFor="productName">Product Name</label>
          <input type="text" id="productName" name="name"
          onChange={(e) =>{setName(e.target.value)}} 
          placeholder="Please enter product name" value={name}/>
        </div>
        <div className="form-group"> 
          <label htmlFor="price">Price</label>
          <input type="number" id="price" name="price" 
          onChange={(e) =>{setPrice(e.target.value.replace(/[^0-9.]/g, ''))}}
          placeholder="Please enter product price" value={price}/>
        </div>
        <div className="form-group"> 
          <label htmlFor="companyName">Company Name</label>
          <input type="text" id="companyName" name="company"
          onChange={(e) =>{setCompany(e.target.value)}} 
          placeholder="Please enter company name" value={company}/>
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input type="text" id="categoryname" name="category"
          onChange={(e) =>{setCategory(e.target.value)}} 
          placeholder="Please enter category name" value={category}/>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
    )
}

export default UpdateProduct;