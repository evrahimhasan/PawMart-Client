import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {
    const { user, logOut } = use(AuthContext)
    const handleLogout = () => {
        console.log('user try to logout');
        logOut()
            .then(() => {
                alert('Logged out successfully')
            })
            .catch((error) => {
                console.log(error);
            });

    }
    return (
        <div className="flex justify-between items-center">
            <div className=''>{user && user.email}</div>
            {/* <div className=''>
                <h1 className='text-green-600 font-extrabold text-2xl'>GreenNest</h1>
            </div> */}
            <div className="nav flex gap-5">
                <NavLink to="/" className={({ isActive }) => isActive ?
                    "text-green-500 underline" : ""}>Home</NavLink>
                <NavLink to="/plants" className={({ isActive }) => isActive ?
                    "text-green-500 underline" : ""}>Plants</NavLink>
                <NavLink to="/myprofile" className={({ isActive }) => isActive ?
                    "text-green-500 underline" : ""}>My Profile</NavLink>
            </div>

            <div className='flex justify-center items-center gap-4'>
                {
                    user ? (
                        <div className="dropdown dropdown-end">

                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="User Avatar"
                                        src={user.photoURL}
                                    />
                                </div>
                            </div>



                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
                            >
                                <li>
                                    <span className="font-semibold">
                                        {user.displayName || user.email}
                                    </span>
                                </li>
                                <li>
                                    <button onClick={handleLogout}>Logout</button>
                                </li>
                            </ul>

                        </div>
                    )
                        // <div className="login-btn">
                        //     <Link onClick={handleLogout} className="btn btn-primary px-10 ">LogOut</Link>
                        // </div>
                        :
                        // <div className="login-btn">
                        //     <Link to='/login' className="btn btn-primary px-10 ">Login</Link>
                        // </div>
                        (
                            <div className='flex gap-3'>
                                <div className="login-btn">
                                    <Link to='/login' className="btn btn-primary px-10 ">Login</Link>
                                </div>
                                <div className="login-btn">
                                    <Link to='/signup' className="btn btn-primary px-10 ">Sign Up</Link>
                                </div>
                            </div>
                        )
                }


            </div>

        </div>
    );
};

export default Navbar;