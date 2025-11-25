import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const nav = () => { navigate("/home") };
  const LoginUI = () => { navigate("/loginload") };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.error) {
        alert(data.error);
        return; 
      }

      LoginUI();

      setTimeout(() => {
        nav();
      }, 2000);

    } catch (err) {
      console.error(err);
      alert("Cannot connect to backend.");
    }
  };

  return (
    <div className='h-screen flex flex-col justify-center items-center gap-4 z-0'>
      <div className='flex justify-center items-center'>
        <div className='border w-80 p-5 flex flex-col items-center gap-6 rounded-lg shadow-xl'>

          <h1 className='text-xl font-bold '>Welcome to your PassMan</h1>

          <input
            type="text"
            placeholder='Enter Username'
            className='border p-2 w-full rounded'
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder='Enter Password'
            className='border p-2 w-full rounded'
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className='border p-2 w-full rounded bg-black text-white'
            onClick={handleLogin} 
          >
            Login
          </button>
        </div>

      </div>
      <div>
        <p className="text-sm">
          Don't have an account?{" "}
          <span
            className="text-blue-500 cursor-pointer underline"
            onClick={() => { navigate("/signup") }}
          >
            Sign up
          </span>
        </p>

      </div>
    </div>

  )
}

export default Login;
