import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData,setFormData] = useState({
    email:"",
    password:""
  });

  const handleChange = (e)=>{

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });

  };

  const handleSubmit = async(e)=>{

    e.preventDefault();

    try{

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/dashboard");

    }catch(error){

      alert("Invalid Credentials");

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-200 to-pink-200">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col gap-5 w-[400px]"
      >

        <h1 className="text-4xl font-bold text-center text-pink-500">
          Admin Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          className="border p-4 rounded-xl"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          className="border p-4 rounded-xl"
        />

        <button
          className="bg-pink-500 text-white p-4 rounded-xl"
        >
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;