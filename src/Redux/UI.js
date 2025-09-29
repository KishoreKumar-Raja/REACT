import React from 'react'
import {useDispatch, useSelector} from "react-redux";
import { addToCart } from './CartAction'; 
const UI = () => {
    const dispatch=useDispatch();
    const cartdata=useSelector((state)=>state.item);
    console.log(cartdata)
    const product = [
        {
            id:"1",
            productname:"Car",
            Price:"1200000"
        },
        {
           id:"2",
            productname:"Bike",
            Price:"330000"
        },
        {
            id:"3",
            productname:"Mobile",
            Price:"33500"
        }
    ]

  return (
    <div>
      <>
        {
            product.map((value,index)=>(
                <div key={index}>
                    <h3 style={{height:"50px",width:"200px", border:"2px solid black", textAlign:"center", color:"light", margin:"5px",padding:"5px"}}>
                        {value.productname}</h3>
                    <button style={{margin:"0px 0px 30px 30px"}} onClick={()=>dispatch(addToCart(value))}>Add to Cart</button>
                </div>
            ))
        }
      </>
      
    </div>
  )
}

export default UI