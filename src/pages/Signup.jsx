import { Link } from "react-router-dom";
import { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6">Signup</h1>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Enter Name" value={formData.name} onChange={handleChange} className="w-full border p-2 rounded mb-4" />

          <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} className="w-full border p-2 rounded mb-4" />

          <input type="password" name="password" placeholder="Enter Password" value={formData.password} onChange={handleChange} className="w-full border p-2 rounded mb-4" />

          <button className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700">Signup</button>
        </form>

        <p className="text-center mt-4">
          Already have an account?
          <Link to="/login" className="text-blue-600 ml-2">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
