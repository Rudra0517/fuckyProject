import React, { useContext, useState } from "react";
import { GlobalContext } from "../globalContext/GlobalContext";

const GithubUsers = () => {
  const { users, setUsers, friends, setFriends } = useContext(GlobalContext);
  const deleteUser = (id) => {
    const result = users.filter((ele) => ele.id !== id);
    setUsers(result);
  };

  const arr = [];
  const addFriend = (id) => {
    for (const ele of users) {
      if (ele.id === id) {
        arr.push(ele);
        setFriends(arr);
      }
    }
  };
  // console.log(friends);
  return (
    <div className="h-[90vh] w-full ml-[200px]">
      <table className="w-full h-full bg-white shadow-md rounded-lg border border-collapse border-gray-300">
        <thead className="border border-gray-300 px-4 py-2 text-left">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-center">ID</th>
            <th className="border border-gray-300 px-4 py-2 text-center">
              Name
            </th>
            <th className="border border-gray-300 px-4 py-2 text-center">
              Image
            </th>
            <th className="border border-gray-300 px-4 py-2 text-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border border-gray-300 px-4 py-2 text-center">
                {user.id}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">
                {user.login}
              </td>
              <td className="border border-gray-300 px-4 py-2 flex items-center justify-center">
                <img
                  src={user.avatar_url}
                  alt=""
                  className="h-[50px] w-[50px] rounded-full"
                />
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">
                <button
                  className="bg-blue-600 px-3 py-1 rounded-md text-[white]"
                  onClick={() => {
                    deleteUser(user.id);
                  }}
                >
                  Delete
                </button>
                <button
                  className="bg-green-600 px-3 py-1 rounded-md text-[white] ml-4"
                  onClick={() => {
                    addFriend(user.id);
                  }}
                >
                  Add Friend
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GithubUsers;
