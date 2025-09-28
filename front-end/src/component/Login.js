import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Login = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();
 useEffect(() =>{
        const auth = localStorage.getItem('user');
        if(auth){
           navigate('/');
        }
    })
    const handleLogin = async(e) =>{
        e.preventDefault();
        console.log(email,password);
        let result = await fetch("http://localhost:5000/login",{
            method:"post",
            body:JSON.stringify({email,password}),
            headers: {
            "Content-Type": "application/json",
             }
           });
           const data = await result.json();
           console.log(data);
           if(data.name){
            localStorage.setItem("user",JSON.stringify(data));
             navigate('/')
           }else{
            console.log("Please enter correct details");
           }
         }
    return(
        <div className='login-container'>
         <form className="login-form">
        <h2 className='login-form'>Login</h2>
        <div className="login-form-group">
          <label htmlFor="name">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            placeholder="Please enter email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
         <div className="login-form-group">
          <label htmlFor="name">Password</label>
          <input
            type="passord"
            id="password"
            name="password"
            placeholder="Please enter password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" onClick={handleLogin} className="submit-btn">
          Login
        </button>
        </form>
        </div>
    )

};
 

export default Login;