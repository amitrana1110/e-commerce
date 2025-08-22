import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Auth from './components/Auth/auth';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Home from './components/Home';
import {store,persistor} from "./redux/store.js"
import {Provider} from "react-redux"
import ProfileData from './components/ProfileData.jsx';
import SearchPage from './components/SearchPage.jsx';
import { PersistGate } from 'redux-persist/integration/react';

const router = createBrowserRouter(
  createRoutesFromElements(
      <Route path='/' element={<App/>}>
        <Route index element={<Home/>}/>
        <Route path='/search' element={<SearchPage/>}/>
        <Route path='/profile' element= {<ProfileData/>}/>
        <Route path='/auth' element={<Signup/>}/>
        <Route path='auth' element={<Auth/>}>
            <Route index element={<Signup/>}/>
            <Route path='login' element={<Login/>}/>
        </Route>
      </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PersistGate loading="loading..." persistor={persistor}>
      <RouterProvider router={router} />
    </PersistGate>
  </Provider>
)

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
