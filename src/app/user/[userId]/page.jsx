import React from 'react';



export const metadata = {
  title: "All Deteils ",
  description: "All Deteils",
};

const UserDetisl = async({params}) => {
    const {userId}=await params
    console.log(userId)
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      const users = await res.json();
      console.log(users)
    return (
      <div className="border ">
        <p className="font-bold text-2xl">Users Name :{users.name}</p>
        <p className="font-bold text-2xl">Users Email :{users.email}</p>
        <p className="font-bold text-2xl">Users Phone Number :{users.phone}</p>
      </div>
    );
};

export default UserDetisl;