import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const UpdateDetails = () => {
    const data = useLoaderData();
    const navigate = useNavigate();
    const handleUpdate=(e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const updateUserData = {name,email};
        fetch(`http://localhost:4000/users/${data._id}`,{
            method: 'PATCH',
            headers:{
            'content-type': 'application/json'
            },
            body: JSON.stringify(updateUserData)

        })
        .then(res=>res.json())
        .then(data=>{

            console.log(data);
            navigate('/');
            alert('data is updated successfully');


        })

    }
    return (
        <div>
            <h1>Update details</h1>
            <form onSubmit={handleUpdate}>
                <input type="text" name='name' defaultValue={data.name} />
                <br />
                <input type="email" name='email' defaultValue={data.email} />
                <br />
                <input type="submit" value="Update" />
            </form>

        </div>
    );
};

export default UpdateDetails;