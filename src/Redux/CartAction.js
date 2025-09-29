// import React from 'react'

// const CartAction = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default CartAction

export const ADD_TO_CART="ADD_TO_CART";
export const REMOVE_FROM_CART="REMOVE_FROM_CART";
 export const addToCart=(item)=>{
    return{
        type:ADD_TO_CART,
        payload:item
    }
}
export const RemoveFromCart=(id)=>{
    return{
        type:REMOVE_FROM_CART,
        payload:id
    }
}