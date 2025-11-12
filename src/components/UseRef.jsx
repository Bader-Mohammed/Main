import {React ,useRef} from 'react'

function UseRef() {
    const InputRef = useRef(null)
    const InputRef2 = useRef(null)
     const InputRef3 = useRef(null)
    const ButtonFoucs = () =>{
        
        InputRef.current.focus()
        InputRef2.current.focus()
        InputRef3.current.scrollIntoView({behavior: 'smooth'})
        InputRef3.current.style.backgroundColor="red";
    }
    return (
        <div>
            <input type="text" placeholder='Type Here' ref={InputRef}  />
            <br />
            <input type="Password" placeholder='Type Here the password' ref={InputRef2}  />
            <br />
            <button onClick={ButtonFoucs}>Focus</button>

            <p >space</p>
            <br /><br /><br /><br /><br/>


            <div
            ref={InputRef3}
            
            >This is the best</div>
        </div>
    )
}

export default UseRef
