import axios from "axios";
import React, { useState, useEffect } from "react";

const Users = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const [avatar, setAvatar] = useState("");
  const [role, setRole] = useState("customer");
  const [ID, setID] = useState(null);
  // 🔹 GET USERS
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get("https://api.escuelajs.co/api/v1/users");
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    getData();
  }, []);

  // 🔹 ADD USER
  const addUser = async () => {
    if (ID) {
      const update = { ID, name, email, password, avatar, role };
      axios.put(`https://api.escuelajs.co/api/v1/users/${ID}`, update);

      let updatedData = data.map((item) => (item.id === ID ? update : item));
      setData(updatedData);
      setName("");
      setEmail("");
      setPassword("");
      setAvatar("");
      setRole("customer");
      setID(null);
    }

    try {
      const res = await axios.post("https://api.escuelajs.co/api/v1/users", {
        name,
        email,
        password,
        avatar,
        role,
      });

      // 🔥 UI update
      setData((prev) => [...prev, res.data]);
      setName("");
      setEmail("");
      setPassword("");
      setAvatar("");
      setRole("customer");
    } catch (err) {
      console.log(err);
    }
  };

  const deleteItem = async (id) => {
    try {
      await axios.delete(`https://api.escuelajs.co/api/v1/users/${id}`);
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="mt-20">
      <div className="grid grid-cols-2 gap-4 mt-10">
        {/* 🔹 Input + Button */}
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 ml-70 w-60"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-60"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 ml-70 w-60"
        />
        <input
          type="text"
          placeholder="Avatar URL"
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
          className="border p-2 w-60"
        />
        {/* Role dropdown */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 mr-2 ml-70 w-60"
        >
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={addUser}
          className="bg-blue-500 w-30 text-white px-4 py-2 hover:bg-blue-600 hover:cursor-pointer"
        >
          {ID ? "Update User" : "Add User"}
        </button>
      </div>

      {/* 🔹 Users List */}
      <div className="grid grid-cols-3 gap-4 mt-10 ml-80">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded shadow-2xl text-[12px] w-55 font-semibold"
          >
            <div>Email: {item.email}</div>
            <div className="text-red-600">Password: {item.password}</div>
            <div className="text-blue-600">Name: {item.name}</div>
            <div className="text-green-500">Role: {item.role}</div>
            <button
              className="bg-red-600 text-white p-2 mt-2 rounded-2xl hover:bg-red-800 hover:cursor-pointer"
              onClick={() => deleteItem(item.id)}
            >
              Delete
            </button>
            <button className="bg-orange-500 text-white ml-2 p-2 rounded-2xl"
              type="submit"
              onClick={() => {
                setID(item.id);
                setName(item.name);
                setEmail(item.email);
                setPassword(item.password);
             
                setRole(item.role);
              }}
            >
              Update
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
