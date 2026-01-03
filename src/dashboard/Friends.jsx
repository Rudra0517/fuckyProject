import React, { useContext } from "react";
import { GlobalContext } from "../globalContext/GlobalContext";

const Friends = () => {
  const { friends, setFriends, users } = useContext(GlobalContext);
  const deleteUser = (id) => {
    const result = friends.filter((ele) => ele.id !== id);
    setFriends(result);
  };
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
          {friends.map((user) => (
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Friends;
