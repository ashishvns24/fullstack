import React,{useEffect} from "react";

const AddProduct = () =>{
   const [name, setName] = React.useState('');
    const [price, setPrice] = React.useState('');
    const [category, setCategory] = React.useState('');
    const [company, setCompany] = React.useState('');
    const [error,setError] = React.useState(false);
    
    const addProduct = async(e) =>{
      // Prevent default form submission behavior (page reload)
        e.preventDefault(); 
      if (!name || !price || !category || !company) {
            setError(true);
            return false;
        }
      const userId = JSON.parse(localStorage.getItem('user'))._id;
      const result = await fetch('http://localhost:5000/add-product',{
        method:'post',
        body:JSON.stringify({name,price,category,company,userId}),
        headers:{
          "Content-Type":"application/json"
        }
      })
       const productResult = await result.json();
      console.warn(productResult);
    }
    return (
        <div className="signup-container">
      <form className="signup-form" onSubmit={addProduct}>
        <div className="form-group">
          <label htmlFor="productName">Product Name</label>
          <input type="text" id="productName" name="name"
          onChange={(e) =>{setName(e.target.value)}} 
          placeholder="Please enter product name" value={name}/>
          {error && !name && <span className=".invalid-input">Enter valid name</span>}
        </div>
        <div className="form-group"> 
          <label htmlFor="price">Price</label>
          <input type="number" id="price" name="price" 
          onChange={(e) =>{setPrice(e.target.value)}}
          placeholder="Please enter product price" value={price}/>
          {error && !price && <span className=".invalid-input">Enter valid price</span>}
        </div>
        <div className="form-group"> 
          <label htmlFor="companyName">Company Name</label>
          <input type="text" id="companyName" name="company"
          onChange={(e) =>{setCompany(e.target.value)}} 
          placeholder="Please enter company name" value={company}/>
          {error && !company && <span className=".invalid-input">Enter valid comany name</span>}
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input type="text" id="categoryname" name="category"
          onChange={(e) =>{setCategory(e.target.value)}} 
          placeholder="Please enter category name" value={category}/>
          {error && !category && <span className=".invalid-input">Enter valid category name</span>}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
    )
}

export default AddProduct;