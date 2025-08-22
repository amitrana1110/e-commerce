import React,{useState,useEffect} from 'react'
import { createSearchParams, useSearchParams } from 'react-router-dom'
import "./home.css"
const baseAPI = "https://aadhargupta.in/api/"


function SearchPage() {
  // const [categoryId, setCategoryId] = useState(1)
  const [categoryItems, setCategoryItems] = useState([]);
 

  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get("query")

  const categoryItem = async ()=>{
    const res = await fetch(`${baseAPI + "search?q="+ query}`,{
      method : "GET",

    }).then(item => item.json())
    
    console.log("i am respose",res);
    
    setCategoryItems(res.hits);
    {console.log(categoryItems);}
  
   
  }


  useEffect(()=>{
      categoryItem()
  },[query])

  return (
    <div className='search_card'>
    
      
    {
            categoryItems && categoryItems.map((item,index) => (
            <div className='product_card' key={index}>
            {console.log("i am item",item)}          
             <div className='product_image' style={{height:"15rem", width:"max", color:"black"}}>
             <img className='product_img' src={item.imageUrl} alt={item.name} />
             </div>
             <h3>{item.name}</h3>
             <p><span className='product_dis'>Discription:</span> {item.description}</p>
             <h3>$ {item.price}</h3>
            </div>
          
        ))
      }
      
    
    </div>
    
  )
}

export default SearchPage