import React, { useState } from 'react'
import "./style.css"
import { useSelector, useDispatch } from 'react-redux'
import img from '../assests/search_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import { Link,useNavigate,NavLink } from 'react-router-dom';
import Profile from './Profile';
function Header(prop) {
    const [searchValue,setSearchValue] = useState("")
    


    const navigate = useNavigate();
    
    const logedIn = useSelector((state) => state.profile.value)
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
          navigate(`/search?query=${searchValue}`)
        }
      };
    const  handleClick = ()=>{
        
        navigate(`/search?query=${searchValue}`)
    }

  return (
    <header>
        <div className='head_wrapper'>
            <div className="website_logo">
                <h1>E-commerce</h1>
                
            </div>
            <ul  className='categories'>
                
                <li><NavLink to="/" className='nav-link'>Home</NavLink></li>
                <li><NavLink to>Contact</NavLink></li>
                <li><NavLink to>About</NavLink></li>
                {/* <li>{logedIn ? "true" : "false"}</li> */}
                {logedIn ? <NavLink className='nav-link' to={"/profile"}><Profile/></NavLink> :<li><NavLink className='nav-link' to="/auth">Sign Up</NavLink></li>}

            </ul>
            <div className="right_header">
                <input onChange={(e)=>{
                    setSearchValue(e.currentTarget.value)}}
                    onKeyDown={handleKeyDown}
                    type="text" className='search_bar' id='searchBar' />
                <img onClick={handleClick} className="search_icon" src={img} alt=""/>
                
            </div>
        </div>
    </header>
  )
}

export default Header