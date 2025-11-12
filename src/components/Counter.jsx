import React, { useEffect, useState } from 'react'
import "../counter.css"
 
export const Counter = () => {
    const [count , setCount] = React.useState(0);
    const [theme , setTheme] = useState("dark")

const increment = () =>{
    setCount(count+1)
   
}
const changeTheme =() => { 
    setTheme(() =>{
    if(theme == "dark"){
    return "light"
    }else{
        return "dark"
    }
    })
}
const Decrement = () =>{
    setCount(count-1)
}
   useEffect(()=>{
        console.log("count :" , count + 1);
        
        
       return()=>{

       }
        
    },[count])

    return (
        <div className='f-div'> 
        <h3>Counter </h3>
            <br />
        <h1>{count}</h1>
        <br />
       <button onClick={Decrement}>-</button>
       <br />
       <button onClick={increment}>+</button>
       <br /><br />
       <button style={{ backgroundColor: theme === "dark" ? "black" : "white" }} onClick={changeTheme}>Change Theme</button>
          <br />
       </div>
      
    )
}

