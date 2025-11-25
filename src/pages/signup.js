import React, { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repassword, setRePassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = async () => {
        if (password !== repassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            console.log("Sending signup request...");

            const res = await fetch("http://localhost:3001/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data = await res.json();
            console.log("Response:", data);

            if (data.error) {
                alert(data.error);
            } else {
                alert("Signup successful!");
                navigate("/login");
            }
        } catch (err) {
            console.error(err);
            alert("Signup failed. Check backend connection.");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
                <button onClick={() => navigate(-1)}>
                    <IoIosArrowBack size={24} />
                </button>

                <h2 className="text-xl font-bold text-center mb-4">Create Account</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border rounded mb-3"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border rounded mb-3"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Re-enter Password"
                    className="w-full p-3 border rounded mb-4"
                    onChange={(e) => setRePassword(e.target.value)}
                />

                <button
                    className="w-full p-3 bg-black text-white rounded"
                    onClick={handleSignup}
                >
                    Sign Up
                </button>
            </div>
        </div>
    );
}

export default Signup;
