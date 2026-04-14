import axios from "axios";
import React, { useEffect, useState } from "react";
import CourseCard from "../Components/course/CourseCard";
import toast from "react-hot-toast";

const CourseList = () => {
    let [allCourses, setAllCourses] = useState([]);

    let handleCourseDelete = async (id) => {
        await axios.delete(`http://localhost:3000/course/${id}`);
        let filtered = allCourses?.filter((el) => el.id != id);
        setAllCourses(filtered);
    };


    let getCourses = async () => {
        try {
            let res = await axios.get("http://localhost:3000/course");
            setAllCourses(res.data);
        } catch (err) {
            toast.error("Error fetching courses");
        }
    };

    useEffect(() => {
        getCourses();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 px-6 py-10">

            {/* Heading */}
            <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
                Explore Courses
            </h1>

            {/* Grid Layout */}
            <div className="
                grid 
                grid-cols-1 
                sm:grid-cols-2 
                md:grid-cols-3 
                lg:grid-cols-4 
                gap-8
                max-w-7xl 
                mx-auto
            ">
                {allCourses.map((el) => {
                    return <CourseCard key={el.id} {...el} handleDelete={handleCourseDelete} />;
                })}
            </div>
        </div>
    );
};

export default CourseList;