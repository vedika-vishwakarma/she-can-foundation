import { useState } from "react";
import axios from "axios";

const Form = () => {

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    message:""
  });

  const [success,setSuccess] = useState("");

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
        "http://localhost:5000/api/forms",
        formData
      );

      setSuccess(res.data.message);

      setFormData({
        name:"",
        email:"",
        message:""
      });

    }catch(error){

      console.log(error);

    }
  };

  return (

    <div className="bg-white p-10 rounded-3xl shadow-2xl">

      <h2 className="text-4xl font-bold text-center text-gray-800 mb-3">
        She Can Foundation Form
      </h2>

      <div className="w-24 h-1 bg-pink-500 mx-auto mb-8"></div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
      >

        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border p-4 rounded-xl outline-pink-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
          className="border p-4 rounded-xl outline-pink-500"
        />

        <textarea
          name="message"
          placeholder="Write your message..."
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          className="border p-4 rounded-xl outline-pink-500"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 rounded-xl font-bold hover:scale-105 transition"
        >
          Submit Form
        </button>

        {
          success && (

            <div className="bg-green-100 text-green-700 p-4 rounded-xl text-center">
              {success}
            </div>

          )
        }

      </form>

    </div>
  );
};

export default Form;