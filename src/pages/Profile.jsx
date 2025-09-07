import React from "react";
import { useAuth } from "../context/AuthContext";


function Profile() {
    const { user } = useAuth();

    return (
        <div className="">
            <h1>Profile Page</h1>
            {user && (
                <div>
                    <h1>Name: {user.firstName} {user.lastName}</h1>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    {/* Display other user information here */}
                </div>
            )}
        </div>
    );
}

export default Profile;
