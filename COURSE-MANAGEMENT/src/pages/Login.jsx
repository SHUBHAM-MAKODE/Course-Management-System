import React, { useContext, useState } from 'react'
import { Auth } from '../Components/context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Login = () => {
    let { login } = useContext(Auth);
    let navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        role: "user"
    })

    const { email, password, role } = formData;

    let handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    let handleSubmit = async (e) => {
        e.preventDefault();

        let res = await axios.get(
            `http://localhost:3000/users?email=${email}&password=${password}&role=${role}`,
        );
        console.log(res.status);
        if (res.status === 200 && res.data.length > 0) {
            login(res.data[0]);
            toast.success("Login Successful");
            navigate("/");
        } else {
            toast.error("User not found");
        }

        setFormData({
            email: "",
            password: "",
            role: "user",
        });
    };


    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-lg w-87.5"
            >
                <h2 className="text-2xl font-bold text-center mb-6">
                    Login
                </h2>

                {/* Email */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm font-medium">
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                        placeholder="Enter email"
                    />
                </div>

                {/* Password */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm font-medium">
                        Password
                    </label>
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                        placeholder="Enter password"
                    />
                </div>

                {/* Role */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm font-medium">
                        Role
                    </label>
                    <select
                        name="role"
                        value={role}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                {/* Button */}
                <button
                    type="submit"
                    className="w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition duration-300 mt-3"
                >
                    Login
                </button>

                {/* Login link */}
                <p className="mt-5 text-gray-600 text-sm">
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        SignUp
                    </Link>
                </p>

            </form>
        </div>
    )
}

export default Login