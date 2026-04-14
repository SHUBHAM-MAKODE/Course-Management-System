import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Auth } from '../context/AuthContext';

const NavBar = () => {
    let { user, logout } = useContext(Auth);
    return (
        <div className='flex gap-8 items-center text-gray-700 font-medium'>

            <Link
                to='/'
                className='hover:text-amber-500 transition duration-300'
            >
                Courses
            </Link>

            {
                user?.role == 'admin' && (
                    <Link
                        to='/add'
                        className='hover:text-amber-500 transition duration-300'
                    >
                        Add-Courses
                    </Link>
                )
            }

            <Link
                to='/cart'
                className='hover:text-amber-500 transition duration-300'
            >
                Cart
            </Link>

            {user ? (
                <button className='text-red-500' onClick={logout}>Logout</button>
            ) : (<Link
                to='/login'
                className='hover:text-amber-500 transition duration-300'
            >
                Login
            </Link>)}

            <Link
                to='/signup'
                className='bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition duration-300'
            >
                Sign Up
            </Link>

        </div>
    )
}

export default NavBar;