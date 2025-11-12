import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import myPhoto from './assets/img/iphone17.jpg'
import secondPhoto from './assets/img/iphone16.jpg'
import thirdPhoto from './assets/img/iphone13.jpg'
import Hithere from './components/Hithere'
import {Counter} from './components/Counter.jsx'
import Athkar from './components/Athkar.jsx'
import ArrayExample from './components/ArrayExample.jsx'
import ObjectExample from './components/ObjectExample.jsx'
import TestWeb from './components/TestWeb.jsx'
import Users from './components/users.jsx'
import Counterr from './components/counterr.jsx'
import SearchJS from './components/SearchJS.jsx'
import UseRef from './components/UseRef.jsx'
function App() {
    //       const [count,setCount] = useState(0);
    //   const handlecount = () =>{
    //            console.log("Count have change");

   
    //  setCount(count+ 1) 
    //   }
  return (
     <>    
     <UseRef/>
      {/* <button onClick={handlecount}>+ 1</button>
            <div>Counter : {count}</div>
            <br /> */}
      {/* <Counterr/> */}
      {/* <SearchJS/> */}
     {/* <Users/> */}
     {/* <TestWeb/> */}
    {/* <ObjectExample/>*/} 
     {/*<ArrayExample/>*/}
  {/*<Athkar/>*/} 
   {/*<Hithere /> */ }  
  
{/* <Counter/>  */}
    </>
  )
}

export default App
