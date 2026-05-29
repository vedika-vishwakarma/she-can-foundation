import { useEffect,useState } from "react";
import axios from "axios";

const Dashboard = ()=>{

  const [forms,setForms] = useState([]);

  useEffect(()=>{

    fetchForms();

  },[]);

  const fetchForms = async()=>{

    try{

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/forms",
        {
          headers:{
            authorization:token
          }
        }
      );

      setForms(res.data);

    }catch(error){

      console.log(error);

    }

  };

  return(

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10 text-pink-500">
        Admin Dashboard
      </h1>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-pink-500 text-white">

            <tr>

              <th className="p-5">Name</th>

              <th className="p-5">Email</th>

              <th className="p-5">Message</th>

            </tr>

          </thead>

          <tbody>

            {
              forms.map((item)=>(
                <tr
                  key={item._id}
                  className="border-b"
                >

                  <td className="p-5">
                    {item.name}
                  </td>

                  <td className="p-5">
                    {item.email}
                  </td>

                  <td className="p-5">
                    {item.message}
                  </td>

                </tr>
              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;