import React, {useState} from 'react'
import {Provider, useDispatch} from "react-redux"
import {store} from "../redux/store.js"
import img from "../assests/shopping-3253839.jpg"
import "./signUp.css"
import { Link , useNavigate} from 'react-router-dom';
const baseAPI = "http://aadhargupta.in/api/"

function Signup(props) {

  const [registerEmail, setRegisterEmail] = useState("")
  const [registerPassword, setRegisterPassword] = useState("")
  const navigate = useNavigate()
  const register = async () => {
          console.log("email: ",registerEmail,"  password: ",registerPassword)
          const res = await fetch(`${baseAPI + "auth/register"}`,{
          method : "POST",
          credentials : "include",
          headers : {"Content-Type" : "application/json"},
          body:JSON.stringify({
              "emailId" : registerEmail,
              "password" : registerPassword
          })
      }).then(item => item.json())
      
      return res;
  
  }
  const handleKeyDown = (e) =>{
    if(e.key === "Enter"){
      {register()}
      navigate("/")
    }
  }

  return (
    <>
    <div className="container">
        <div className="signUp_wrapper">
            <div className="right">
                <h1 className="signUp_heading">Create an account</h1>
                <p className="signUp_subHeading">Enter your details below</p>
                <input onChange={e => setRegisterEmail(e.target.value)} className="signUp" type="email" id="signUp_email" placeholder="email" required /><br /> <br />
                <input onKeyDown={()=>handleKeyDown} onChange={e => setRegisterPassword(e.target.value)} className="signUp" type="password" id="signUp_password" placeholder="password" required /><br /> <br />
                <button onClick={register} className="createBtn" id="createBtn">Create Account</button>
                <div className="login_account">
                    <p className="login_info">Already have account?  <Link to="/auth/login" className="login_acc active">  Log in</Link></p>
                </div>
            </div>
        </div>
    </div>

    
    </>
  )
}

export default Signup;