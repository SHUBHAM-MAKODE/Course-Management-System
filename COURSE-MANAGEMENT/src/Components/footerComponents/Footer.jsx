import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                        Learn<span className="text-amber-500">Hub</span>
                    </h2>
                    <p className="text-sm">
                        Learn anything, anytime. Build your skills with our best courses.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                        Quick Links
                    </h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/" className="hover:text-amber-500 transition">
                                Courses
                            </Link>
                        </li>
                        <li>
                            <Link to="/cart" className="hover:text-amber-500 transition">
                                Cart
                            </Link>
                        </li>
                        <li>
                            <Link to="/login" className="hover:text-amber-500 transition">
                                Login
                            </Link>
                        </li>
                        <li>
                            <Link to="/signup" className="hover:text-amber-500 transition">
                                Sign Up
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
                    <p className="text-sm">Email: support@learnhub.com</p>
                    <p className="text-sm">Phone: +91 98765 43210</p>
                </div>

            </div>

            {/* Bottom */}
            <div className="text-center text-sm text-gray-500 mt-8 border-t border-gray-700 pt-5">
                © 2026 LearnHub. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer