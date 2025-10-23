import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className="flex justify-between items-center">
            <div className=''>
                <h1 className='text-green-600 font-extrabold text-2xl'>GreenNest</h1>
            </div>
            <div className="nav flex gap-5">
                <NavLink to="/" className={({ isActive }) => isActive ?
                    "text-green-500 underline" : ""}>Home</NavLink>
                <NavLink to="/plants" className={({ isActive }) => isActive ?
                    "text-green-500 underline" : ""}>Plants</NavLink>
                <NavLink to="/myprofile" className={({ isActive }) => isActive ?
                    "text-green-500 underline" : ""}>My Profile</NavLink>
            </div>
            <div className="login-btn">
                <Link to='/auth/login' className="btn btn-primary px-10 ">Login</Link>
            </div>
        </div>
    );
};

export default Navbar;