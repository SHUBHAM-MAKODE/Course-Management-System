import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const PrivateRoutes = ({ children }) => {
    let { user } = useContext(Auth);

    return (
        user?.role == 'admin' ? children : <Navigate to="/" />

    )
}

export default PrivateRoutes