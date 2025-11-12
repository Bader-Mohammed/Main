import React, { memo, useState } from 'react'


function SearchJS() {
       const [text,setText]= useState("");
       console.log("Search have renders");
       
  
const handleSearch = (e) =>{
     setText(e.target.value)
}
    return (
        <div>
           

         
            <input type="text" value={text} onChange={handleSearch}/>
            <br /><br />
            <div><p>You are Searching For : {text}</p></div>
            </div>
    )
}

export default memo(SearchJS)



