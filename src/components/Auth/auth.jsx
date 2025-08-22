import { Outlet } from "react-router-dom";
import img from "../../assests/shopping-3253839.jpg"
import { useOutletContext } from 'react-router-dom';

function Auth(){

    return(
        <>
            <div style={{display:"flex",marginTop: "40px"}}>
                <img className='signUp_img' src={img} alt="" />
                <Outlet/>
            </div>
        </>
    )
}

export default Auth