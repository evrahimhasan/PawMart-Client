import { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const SignUp = () => {
    const { createUser, setUser } = use(AuthContext)
    const handleSignup = (e) => {
        e.preventDefault()
        console.log(e.target)
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        console.log({ name, photo, email, password });
        createUser(email, password)
            .then(result => {
                const user = result.user;
                // console.log(user);
                setUser(user)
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
                        <label className="label">Name</label>
                        <input type="text"
                            name='name'
                            className="input"
                            placeholder="Name"
                            required />

                        {/* Photo URL */}
                        <label className="label">Photo URl</label>
                        <input type="text"
                            name='photo'
                            className="input"
                            placeholder="Photo URl"
                            required />

                        {/* email */}
                        <label className="label">Email</label>
                        <input type="email"
                            name='email'
                            className="input"
                            placeholder="Email"
                            required />

                        {/* password */}
                        <label className="label">Password</label>
                        <input type="password"
                            name='password'
                            className="input"
                            placeholder="Password"
                            required />


                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='font-semibold pt-5'>Already Have An Account ?
                            <Link className='text-secondary' to='/login'> Login</Link></p>

                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default SignUp;