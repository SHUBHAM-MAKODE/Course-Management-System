import axios from "axios";
import React, { useEffect, useState } from "react";
import { v4 as rId } from "uuid";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const UpdateCourse = () => {
    let navigate = useNavigate();
    let { id } = useParams();
    const [courseData, setCourseData] = useState({
        c_name: "",
        c_image: "",
        c_duration: "",
        c_fee: "",
        rating: "",
        c_tutor: "",
    });

    const { c_name, c_image, c_duration, c_fee, rating, c_tutor } = courseData;

    let getCourse = async () => {
        try {
            let res = await axios.get(`http://localhost:3000/course/${id}`);
            setCourseData(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        getCourse();
    }, [id]);

    const handleChange = (e) => {
        setCourseData({ ...courseData, [e.target.name]: e.target.value });
    };



    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!c_name || !c_duration || !c_fee || !rating || !c_tutor || !c_image) {
            return toast.error("All fields are required");
        }

        try {
            let res = await axios.put(`http://localhost:3000/course/${id}`, courseData);

            if (res.status === 200) {
                toast.success("Course updated successfully");
                navigate("/");
            }

            setCourseData({
                id: rId(),
                c_name: "",
                c_image: "",
                c_duration: "",
                c_fee: "",
                rating: "",
                c_tutor: "",
            });
        } catch (err) {
            toast.error("Error updating course");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center 
        bg-linear-to-br from-amber-100 to-orange-200 px-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg"
            >
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
                    Update Course
                </h2>

                {/* Course Name */}
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Course Name
                    </label>
                    <input
                        type="text"
                        name="c_name"
                        value={c_name}
                        onChange={handleChange}
                        placeholder="Enter course name"
                        className="w-full px-4 py-2 border rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    />
                </div>

                {/* Duration */}
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Duration
                    </label>
                    <input
                        type="text"
                        name="c_duration"
                        value={c_duration}
                        onChange={handleChange}
                        placeholder="e.g. 3 Months"
                        className="w-full px-4 py-2 border rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    />
                </div>

                {/* Author */}
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Author
                    </label>
                    <input
                        type="text"
                        name="c_tutor"
                        value={c_tutor}
                        onChange={handleChange}
                        placeholder="Instructor name"
                        className="w-full px-4 py-2 border rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    />
                </div>

                {/* Fee */}
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Course Fee
                    </label>
                    <input
                        type="number"
                        name="c_fee"
                        value={c_fee}
                        onChange={handleChange}
                        placeholder="Enter fee"
                        className="w-full px-4 py-2 border rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    />
                </div>
                {/* Rating */}
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Course Rating
                    </label>
                    <input
                        type="number"
                        name="rating"
                        value={rating}
                        onChange={handleChange}
                        placeholder="Enter rating (1-5)"
                        className="w-full px-4 py-2 border rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    />
                </div>

                {/* Image URL */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Course Image URL
                    </label>
                    <input
                        type="url"
                        name="c_image"
                        value={c_image}
                        onChange={handleChange}
                        placeholder="Paste image link"
                        className="w-full px-4 py-2 border rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    />
                </div>

                {/* Button */}
                <button
                    type="submit"
                    className="w-full bg-amber-500 text-white py-2.5 rounded-xl 
          font-semibold hover:bg-amber-600 active:scale-95 
          transition duration-300 shadow-md"
                >
                    Update Course
                </button>
            </form>
        </div>
    );
};

export default UpdateCourse;