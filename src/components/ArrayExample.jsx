import React from 'react'

function ArrayExample() {
    const [items,setItem] = React.useState(["apple","Bannana"])
    const addItem = () => {
        setItem([...items,"Orange"])
    }
    return (
        <div>
            <h1>Fruite</h1>
            <br />
            <ul>
                {items.map((item , idx) => (
                     <li key={idx}>{item}</li>
                )
                )}
            </ul>
            <button onClick={addItem}>+</button>
        </div>
    )
}

export default ArrayExample
