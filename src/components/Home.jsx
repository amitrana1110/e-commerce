import React, {useState, useEffect, useMemo} from 'react'
import { Link, NavLink } from 'react-router-dom';
import "./home.css"
import ProductCards from './Cards/ProductCards';
const baseAPI ="https://aadhargupta.in/api/"
// const baseAPI ="https://e-commerce-commerce-products-service-1.onrender.com/"


function Home(){
  // const [currentCategory, setCurrentCategory] = useState("")
  const [categoryId, setCategoryId] = useState(1)
  const [categories, setCategories] = useState([]);

  const order = {
    LowToHigh:"asc",
    HighToLow:"desc"
  }
const [sortBy , setSortBy] = useState("price")
const [sortDir,setSortDir] = useState("asc")
const [pageSize,setPageSize]  = useState("12")
const [categoryItems, setCategoryItems] = useState([]);
const [pageNumber,setPageNumber] = useState("0");

  const [loading,setLoading] = useState(true);

  const productCategories = async ()=>{
    const res = await fetch(`${baseAPI + "categories"}`,{
      method : "GET",

    }).then(item => item.json())

    
    setCategories(res);
    setLoading(false)
  }
  // debounce

  function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

const categoryItem = async ()=>{
  console.log(sortDir)
  // const pageNumber = 
  let size = pageSize || " "
  const res = await fetch(`${baseAPI + "categories/"+ categoryId+"?"+"page="+pageNumber+"&"+"sortDir="+sortDir+"&"+"size="+size + "&" + "sortBy="+sortBy}`,{
    method : "GET",

  }).then(item => item.json())
  
  console.log(res);
  
  setCategoryItems(res.content);
  
    setLoading(false)
  }
  
  useEffect(()=>{
    productCategories();
  },[])
  
  const products = debounce(categoryItem, 2000);
  useEffect(()=>{
    products()
  },[categoryId,pageSize,sortDir])


  return (
    <>
    <div className='product_categories'>
      <div className="categories_wrapper">
        {/* <Link className='product'>Men's Fesion</Link> */}
        {loading ? (
        <p>Loading...</p>
      ) : (
        categories && (
          
          <ul className='product_list'>
            {
            categories.map(element => (
            <NavLink   id={element.id} onClick={(e) =>setCategoryId(e.target.id)} className='product' key={element.id}>{element.name}</NavLink>

          )
        )
          }
          </ul>
        )
      )}
        

      </div>
      <div className='product_line'></div>
      <div className="display_products">
        <div className='sorting'>
          <label htmlFor="sort">Sort</label>
          <select onChange={(e) =>{setSortDir(order[e.target.value])}} className='right_margin' name="" id="sort">

            {/* <option value="select">select</option> */}
          <option value="LowToHigh">LowToHigh</option>
          <option value="HighToLow">HighToLow</option>
          </select>
          <label htmlFor="item_onPage">Item Per Page</label>
          <select onChange={(e)=> setPageSize(e.target.value)} name="" id="item-onPage">
            {/* <option value="">Select</option> */}
            <option value="12">12-items</option>
            <option value="9">9-items</option>
            <option value="3">3-items</option>
          </select>
        </div>
        <div className='product-container'>
          {
            categoryItems.length && categoryItems.map((item,index) => (
            
              <ProductCards key={item.id} id={item.id} img = {item.imageUrl} description = {item.description} name = {item.name} price = {item.price}/>
          
            ))
          }
          </div>
        
        
      </div>

    </div>
    </>
  )
}
export default Home
