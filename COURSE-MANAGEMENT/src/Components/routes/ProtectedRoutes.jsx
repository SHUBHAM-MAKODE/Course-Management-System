import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const ProtectedRoutes = ({ children }) => {
    let { user } = useContext(Auth);

    return user ? children : <Navigate to="/login" />

}

export default ProtectedRoutes