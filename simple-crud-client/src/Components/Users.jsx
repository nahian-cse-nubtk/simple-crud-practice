import React, { useState } from 'react';
import { Link } from 'react-router';

const Users = ({users}) => {
    const initalUser = users;
    const [userData, setUserData] = useState(initalUser);
    //console.log(userData);
    const handleAddUser =(e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        //console.log(name, email);
        const newUser={name,email};

        fetch('http://localhost:4000/users',{
            method: 'POST',
            headers:{
                'content-type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.insertedId){
                newUser._id = data.insertedId;
                //console.log(newUser);
                setUserData([...userData,newUser]);
                alert('data insert successful');
            }
        });

    }
    const handleDeleteUser=(id)=>{
        fetch(`http://localhost:4000/users/${id}`,{
            method:"DELETE"
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.deletedCount){

                const remainingData = userData.filter(data=>data._id !== id);
                setUserData(remainingData);
                alert('delete successful');
            }
        });
    }
    return (
        <div>
            <h1>Create User</h1>
            <form onSubmit={handleAddUser}>
                <input type="text" name='name' placeholder='name' />
                <br />
                <input type="email" name="email" placeholder='email'/>
                <br />
                <input type="submit" value="Submit" />
            </form>

            <div>
                <h1>All user</h1>
                {
                    userData.map(data=><div key={data._id}>{data.name},  {data.email}
                        <Link to={`/users/${data._id}`}>Details</Link>
                        <button onClick={()=>handleDeleteUser(data._id)}>X</button>
                        <Link to={`update/${data._id}`}>Edit</Link>
                    </div>)
                }
            </div>

        </div>
    );
};

export default Users;