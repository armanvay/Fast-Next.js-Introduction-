import Link from 'next/link';
import React from 'react';
export const metadata = {
  title: "All page",
  description: "All User Page",
};

const UserPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users=await res.json()
    return (
      <div>
        <div className="grid grid-cols-3 gap-10 mt-10 max-w-6xl mx-auto">
          {users.map((user) => (
            <div key={user.id} className="card bg-base-100  shadow-sm">
              <div className="card-body">
                <h2 className="card-title">{user.name}</h2>
                <p>
                  A card component has a figure, a body part, and inside body
                  there are title and actions parts
                </p>
                <div className="card-actions justify-end">
                  <Link href={`/user/${user.id}`}>
                    <button className='btn'>Detisl Info</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
};

export default UserPage;