import React from 'react'
import img from "../assests/person_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"

function Profile() {

  return (
    <div className='profile_logo'>
        <img className='profile_icon' src={img} alt="" />
    </div>
  )
}

export default Profile