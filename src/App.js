import React, {useState} from 'react';
import Header from './components/Header';
// import Signup from './components/Signup';
import {Outlet} from 'react-router-dom'
import {store} from "./redux/store.js"
import {Provider} from "react-redux"
import { useSelector, useDispatch } from 'react-redux';


function App() {
  const [querry,setQuerry] = useState("")
  const profile = useSelector((state) => state.profile.value)
  
  return (
    <>

    <Header/>
    < nav>{profile}{console.log(querry)} </nav>
    <div>
      <Outlet />
    </div>
    
    </>
  );
}

export default App;
