import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/Input";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  }

  function validate() {
    let newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid Email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    console.log(formData);

    alert("Login Successful");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit}>
          <Input label="Email" type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} error={errors.email} />

          <Input label="Password" type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} error={errors.password} />

          <button className="w-full bg-green-600 hover:bg-green-700 text-white rounded p-2 mt-2">Login</button>
        </form>

        <p className="text-center mt-5">
          Don't have an account?
          <Link to="/signup" className="text-blue-600 ml-2">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
