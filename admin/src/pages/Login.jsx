import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      console.log(data.message);
      return;
    }

    
    localStorage.setItem("token", data.token);

   
    localStorage.setItem("user", JSON.stringify(data.user));

    console.log("Login success:", data);
    navigate("/dashboard");

  } catch (error) {
    console.log("Login error:", error);
  }
};


  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-80 p-6 shadow-lg rounded"
      >
        <h2 className="text-xl font-bold text-center">Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Your Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Your Password"
          value={formData.password}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-[#0a1f44] text-white p-2 rounded hover:bg-[#081735]"
        >
          Login
        </button>
      </form>
    </div>
  );
}