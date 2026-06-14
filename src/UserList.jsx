import { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setListOfUser(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-r from-indigo-500 to-purple-600 p-8">
      <h1 className="text-4xl font-bold text-center text-white mb-10">
        User List
      </h1>

      {/* 🔄 Loading State */}
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listOfUser.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {user.name}
              </h2>

              <p className="text-gray-600">
                <span className="font-bold text-indigo-600">Email:</span>{" "}
                {user.email}
              </p>

              <p className="text-gray-600">
                <span className="font-bold text-indigo-600">Phone:</span>{" "}
                {user.phone}
              </p>

              <p className="text-gray-600">
                <span className="font-bold text-indigo-600">Company:</span>{" "}
                {user.company.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;