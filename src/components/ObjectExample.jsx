import React from 'react'

function ObjectExample() {
    const [users,setUsers] = React.useState([{id:1,name:"Bader",age:20}])
        const addUser = () => {
            setUsers([...users,{id:Date.now(),name:"Ali",age:22}])
        }
    return (
        <div>
            <h1>Users</h1>
            <br />
            <ul>
                {users.map((user) => (
                     <li key={user.id}>{user.name}{user.age}{user.id}</li>
                     
                )
                )}
            </ul>
            <button onClick={addUser}><h1>Add</h1></button>
        </div>
    )
}

export default ObjectExample
