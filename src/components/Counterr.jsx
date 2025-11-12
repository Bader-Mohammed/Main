import {useState} from 'react'

function Counterr() {
          const [count,setCount] = useState(0);
      const handlecount = () =>{
               console.log("Count have change");

   
     setCount(count+ 1) 
}
    return (
        <div>
             <button onClick={handlecount}>+ 1</button>
            <div>Counter : {count}</div>
            <br />
        </div>
    )
}

export default Counterr
