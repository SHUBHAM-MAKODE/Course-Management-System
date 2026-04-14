import React, { useContext } from "react";
import { Auth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const CourseCard = ({
    handleDelete,
    id,
    c_image,
    c_name,
    c_tutor,
    c_duration,
    c_fee,
    rating,
}) => {
    const { user } = useContext(Auth);

    return (
        <div className="group max-w-sm bg-white rounded-2xl shadow-md overflow-hidden 
        transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">

            {/* Image */}
            <div className="relative overflow-hidden">
                <img
                    src={c_image}
                    alt={c_name}
                    className="w-full h-44 object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Rating */}
                <div className="absolute top-2 right-2 bg-yellow-400 text-white text-xs px-2 py-0.5 rounded-full">
                    ⭐ {rating}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">

                {/* Title */}
                <h2 className="text-base font-semibold text-gray-800 leading-snug line-clamp-2 mb-1">
                    {c_name}
                </h2>

                {/* Tutor + Duration */}
                <div className="text-xs text-gray-500 flex justify-between">
                    <span>👨‍🏫 {c_tutor}</span>
                    <span>⏱ {c_duration}</span>
                </div>

                {/* Price + Action */}
                <div className="flex items-center justify-between mt-2">
                    <p className="text-base font-bold text-green-600">
                        ₹ {c_fee}
                    </p>

                    {user?.role === "admin" ? (
                        <div className="flex gap-2">
                            <Link to={`/update/${id}`} className="text-xs bg-yellow-400 text-white px-2 py-1 rounded-md hover:bg-yellow-500">
                                ✏️ Update
                            </Link>
                            <button
                                className="text-xs bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600"
                                onClick={() => handleDelete(id)}
                            >
                                🗑 Delete
                            </button>
                        </div>
                    ) : (
                        <Link to={`/course/${id}`} className="text-xs bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
                            View Details
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseCard;