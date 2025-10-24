import { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";

const SignUp = () => {
    const { createUser, setUser, updateUser } = use(AuthContext)
    const [show, setShow] = useState(false);
    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault()
        console.log(e.target)
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        console.log({ name, photo, email, password });

        const regExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/;
        if (!regExp.test(password)) {
            alert("Password must be at least 6 characters long and include uppercase, lowercase, number, and special character.");
            return;
        }

        createUser(email, password)
            .then(result => {
                const user = result.user;
                // console.log(user);
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo })
                        navigate('/')
                    })
                    .catch((error) => {
                        console.log(error);
                        setUser(user)
                    });
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage)
            });

    }
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='text-2xl font-semibold text-center'>Sign Up your account</h2>
                <form onSubmit={handleSignup} className="card-body">
                    <fieldset className="fieldset">
                        {/* name */}
                        <div>
                            <label className="label">Name</label>
                            <input type="text"
                                name='name'
                                className="input"
                                placeholder="Name"
                                required />
                        </div>

                        {/* Photo URL */}
                        <div>
                            <label className="label">Photo URl</label>
                            <input type="text"
                                name='photo'
                                className="input"
                                placeholder="Photo URl"
                                required />
                        </div>

                        {/* email */}
                        <div>
                            <label className="label">Email</label>
                            <input type="email"
                                name='email'
                                className="input"
                                placeholder="Email"
                                required />
                        </div>

                        {/* password */}
                        <div className="relative">
                            <label className="label">Password</label>
                            <input type={show ? "text" : "password"}
                                name='password'
                                className="input"
                                placeholder="Password"
                                required />
                            <span onClick={() => setShow(!show)} className="absolute right-7 top-8 cursor-pointer z-50">
                                {show ? <IoEyeOff className="h-4 w-4"></IoEyeOff> : <FaEye className="h-4 w-4"></FaEye>}
                            </span>
                        </div>


                        <button type='submit' className="btn btn-neutral mt-4">Sign Up</button>
                        <p className='font-semibold pt-5 text-center'>Already Have An Account ?
                            <Link className='text-secondary' to='/login'> Login</Link></p>

                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default SignUp;