import React from 'react'

const List = () => {
    let fruits=["Orange","Apple","Banana","Straberry"];
  return (
    <div>
        <ol>
            {
                fruits.map((value,index)=>(
                    <li key={index}>{value}</li>
                ))
             }
        </ol>
    </div>
  )
}

export default List
