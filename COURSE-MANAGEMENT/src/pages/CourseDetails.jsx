import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Auth } from '../Components/context/AuthContext';

const CourseDetails = () => {
    let { user } = useContext(Auth);
    let [course, setCourse] = useState(null);
    let { id } = useParams()
    let navigate = useNavigate();

    async function fetchCourseDetails() {
        let res = await axios.get(`http://localhost:3000/course/${id}`)
        setCourse(res.data)
    }

    useEffect(() => {
        fetchCourseDetails()
    }, [id])

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-8">

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mb-6 bg-white shadow px-4 py-2 rounded-lg hover:bg-gray-100 transition"
            >
                ← Back
            </button>

            {/* Main Container */}
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

                {/* Image */}
                <img
                    src={course?.c_image}
                    alt={course?.c_name}
                    className="w-full h-80 object-cover"
                />

                {/* Content */}
                <div className="p-6 md:p-8 space-y-4">

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        {course?.c_name}
                    </h1>

                    {/* Tutor */}
                    <p className="text-gray-600 text-sm">
                        👨‍🏫 <span className="font-medium">{course?.c_tutor}</span>
                    </p>

                    {/* Info Row */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span>⏱ {course?.c_duration}</span>
                        <span>⭐ {course?.rating}</span>
                    </div>

                    {/* Price */}
                    <p className="text-2xl font-bold text-green-600">
                        ₹ {course?.c_fee}
                    </p>

                    {/* Button */}
                    {
                        user?.role != null ? (
                            <button className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-xl 
                             hover:bg-blue-700 active:scale-95 transition duration-300 shadow-md">
                                Add to Cart
                            </button>
                        ) : (
                            <Link to="/login" className="mt-4 text-red-500 font-medium">
                                Please login to enroll in this course.
                            </Link>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default CourseDetails