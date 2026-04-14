import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout';
import CourseList from './pages/CourseList';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Cart from './pages/Cart';
import './App.css';
import AddCourse from './pages/AddCourse';
import CourseDetails from './pages/CourseDetails';
import UpdateCourse from './pages/UpdateCourse';
import PrivateRoutes from './Components/routes/PrivateRoutes';
import ProtectedRoutes from './Components/routes/ProtectedRoutes';
const App = () => {
    let MyRouter = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    path: "/",
                    element: (
                        <ProtectedRoutes>
                            <CourseList />
                        </ProtectedRoutes>
                    )
                },
                {
                    path: "course/:id",
                    element: <CourseDetails />
                },
                {
                    path: "login",
                    element: <Login />
                },
                {
                    path: "signup",
                    element: <SignUp />
                },
                {
                    path: "cart",
                    element: (
                        <ProtectedRoutes>
                            <Cart />
                        </ProtectedRoutes>
                    )
                },
                {
                    path: "add",
                    element: (
                        <PrivateRoutes>
                            <AddCourse />
                        </PrivateRoutes>
                    )
                },
                {
                    path: "update/:id",
                    element: <UpdateCourse />
                },
            ]
        },
    ]);
    return <RouterProvider router={MyRouter} />
}

export default App