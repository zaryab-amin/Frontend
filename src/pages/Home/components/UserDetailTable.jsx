import React from "react";

const UserTable = ({ users, formatDate }) => {
  return (
    <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] h-[30vh] overflow-y-auto overflow-x-hidden ">
      <table className="w-[100vh] ">
        <div className="my-2 w-[60vh] ">
          <thead className="my-2">
            <tr>
              <th className="w-[30vh] text-justify text-tableText">
                User name
              </th>
              <th className="w-[12.5vh] text-justify text-tableText ">
                Company
              </th>
              <th className="w-[12.5vh] text-justify text-tableText ">Score</th>
              <th className="w-[12.5vh] text-justify text-tableText ">
                Time Taken
              </th>
              <th className="w-[12.5vh] text-center text-tableText">Result</th>
            </tr>
          </thead>
        </div>
        <tbody className="my-2">
          {users.map((user) => (
            <div className="my-2  bg-white px-[1%] rounded-lg shadow-lg py-[1%]">
              <tr>
                <td className="w-[30vh] text-justify mt-1">
                  <div>
                    <p>{user.name}</p>
                    <p className="text-tableText my-[0.5%]">
                      Created : {user.createdAt}
                    </p>
                  </div>
                </td>
                <td className="w-[12.5vh] text-justify ">{user.company}</td>
                <td className="w-[12.5vh] text-justify ">{user.score}</td>
                <td className="w-[12.5vh] text-justify ">{user.timeTaken}</td>
                <td className="w-[12.5vh] text-center">
                  <div
                    className={`text-center rounded-lg py-1 ${
                      user.result === "pass" ? "bg-green-300" : "bg-rose-300"
                    }`}
                  >
                    <p>{user.result}</p>
                  </div>
                </td>
              </tr>
            </div>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
