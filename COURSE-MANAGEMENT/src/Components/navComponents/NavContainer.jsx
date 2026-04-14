import React from 'react'
import Logo from './Logo'
import NavBar from './NavBar'

const NavContainer = () => {
    return (
        <div className='flex h-20 justify-between items-center px-10 md:px-20 bg-white shadow-md'>
            <Logo />
            <NavBar />
        </div>
    )
}

export default NavContainer;