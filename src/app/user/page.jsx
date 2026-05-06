import React from 'react';

const UsrPage =async () => {
    const res=await fetch("http://localhost:5000/user")
    const user=await res.json()
    console.log(user);
    return (
        <div>
            user page length: {user.length}
        </div>
    );
};

export default UsrPage;