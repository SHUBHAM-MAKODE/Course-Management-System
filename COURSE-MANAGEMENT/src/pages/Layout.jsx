import React from 'react'
import NavContainer from '../Components/navComponents/NavContainer'
import Footer from '../Components/footerComponents/Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div className='h-cover flex flex-col'>
            <div>
                <NavContainer />
            </div>
            <div className='grow min-h-[70vh]'>
                <Outlet />
            </div>
            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Layout