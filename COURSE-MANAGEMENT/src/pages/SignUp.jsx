import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { v4 as randomId } from 'uuid'

const SignUp = () => {
    let navigate = useNavigate()

    const [formData, setFormData] = useState({
        id: randomId(),
        username: "",
        password: "",
        confirmPassword: "",
        email: "",
        role: "user"
    })

    const { username, password, confirmPassword, email } = formData

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    let sendData = async (data) => {
        try {
            let res = await axios.post("http://localhost:3000/users", data)
            if (res.status === 201) {
                toast.success("Account created Successfully!!")
                navigate('/login')
            }
        } catch (error) {
            toast.error('Some error occurred!!')
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!username || !password || !confirmPassword || !email) {
            toast.error("Please fill all fields!!")
            return
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match ❌")
            return
        }

        let alreadyExist = await axios.get(`http://localhost:3000/users?email=${email}`)

        if (alreadyExist.data.length > 0) {
            toast.error("User already exists")
            return
        }

        sendData(formData)
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-amber-100 to-orange-200 px-4">

            <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">

                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Create Account
                </h2>

                <form onSubmit={handleSubmit}>

                    {/* Username */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Username
                        </label>
                        <input
                            type="text"
                            name="username"
                            value={username}
                            onChange={handleChange}
                            placeholder="Enter username"
                            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-3">
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm password"
                            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                        />
                    </div>

                    {/* Error */}
                    {password && confirmPassword && password !== confirmPassword && (
                        <p className="text-red-500 text-sm mb-3">
                            Passwords do not match
                        </p>
                    )}

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full bg-amber-500 text-white py-2.5 rounded-xl font-semibold hover:bg-amber-600 active:scale-95 transition duration-300 shadow-md"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-sm text-gray-600 mt-5">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-amber-600 font-semibold hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default SignUp