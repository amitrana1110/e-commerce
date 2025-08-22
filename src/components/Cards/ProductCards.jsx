import React,{useState,useEffect} from 'react'

function ProductCards(props) {
   const [searchItem,setSearchItem] = useState("")
 
  return (

   <div className='product_card '>

        <div className='product_image' style={{height:"15rem", width:"max", color:"black"}}>
           <img className='product_img' src={props.img} />
        </div>
        <h3>{props.name}</h3>
        <p><span className='product_dis'>Discription:</span> {props.description}</p>
        <h3>$ {props.price}</h3>
    </div>
  )
}

export default ProductCards