import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className="flex justify-between items-center">
            <div className=''></div>
            <div className="nav flex gap-5">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/plants">Plants</NavLink>
                <NavLink to="/myprofile">My Profile</NavLink>
            </div>
            <div className="login-btn">
                <Link to='/auth/login' className="btn btn-primary px-10 ">Login</Link>
            </div>
        </div>
    );
};

export default Navbar;