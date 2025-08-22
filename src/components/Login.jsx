import {Provider, useDispatch} from "react-redux"
import {store} from "../redux/store.js"
import { toggleLogin } from "../redux/profile/profileSlice.js";
import React, {useState} from 'react'
import img from "../assests/shopping-3253839.jpg"
import "./signUp.css"
import { Link, Navigate, useNavigate } from 'react-router-dom';
const baseAPI = "https://aadhargupta.in/api/"	





function Login() {
    const dispatch = useDispatch()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigator = useNavigate()

    const loginUser = async () => {
        console.log("email: ",email,"  password: ",password)
        const res = await fetch(`${baseAPI + "auth/login"}`,{
        method : "POST",
        credentials : "include",
        headers : {"Content-Type" : "application/json"},
        body:JSON.stringify({
            "emailId" : email,
            "password" : password
        })
    }).then(item => item.json())
     if (res.code  === 200) {
            dispatch(toggleLogin())   
            navigator("/")
            console.log("Login success,state updated")
        } else {
            alert("Login failed")
        }
    return res;

    
}
const handleKeyDown = (e) =>{
    if(e.key === "Enter"){
        navigator("/")
        {loginUser()}
    }
}
  return (
    <>
    <div className="container">
        <div className="signUp_wrapper">
            <div className="right">
                <h1 className="signUp_heading">Login an account</h1>
                <p className="signUp_subHeading">Enter your details below</p>
                <form action="submit">
                    <input onChange={e => setEmail(e.target.value)} className="signUp" id="signUp_email" placeholder="email" type='email'/><br /> <br />
                    <input onKeyDown={handleKeyDown} onChange={e => setPassword(e.target.value)} className="signUp"  id="signUp_password" placeholder="password" type='password' /><br /> <br />
                </form>
                    <button  onClick={loginUser} className="createBtn" id="createBtn">Login Account</button>
                <div className="login_account">
                    <p className="login_info">Don't have account?  <Link to="/auth" className="login_acc active">  Sign up</Link></p>
                </div>
            </div>
        </div>
    </div>

    
    </>
  )
}

export default Login;