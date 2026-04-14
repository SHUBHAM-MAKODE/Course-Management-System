import React from 'react'
import { Link } from 'react-router-dom'

const Logo = () => {
    return (
        <Link
            to="/"
            className="flex items-center gap-3 hover:scale-105 transition duration-300"
        >

            {/* Logo Icon */}
            <div className="w-10 h-10 bg-amber-500 text-white flex items-center justify-center rounded-lg font-bold text-lg shadow">
                L
            </div>

            {/* Logo Text */}
            <h1 className="text-2xl font-bold text-gray-800 tracking-wide">
                Learn<span className="text-amber-500">Hub</span>
            </h1>

        </Link>
    )
}

export default Logo;