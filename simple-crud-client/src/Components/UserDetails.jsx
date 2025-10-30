import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const userData = useLoaderData();

    return (
        <div>
            <h1>{userData.name}</h1>
            <h2>{userData.email}</h2>

        </div>
    );
};

export default UserDetails;