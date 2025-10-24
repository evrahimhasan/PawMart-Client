import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';

const MyProfile = () => {
    const { user } = use(AuthContext)
    const { photoURL, displayName, email } = user || {}
    return (
        <div className='flex justify-center items-center my-25 '>
            <div className=' bg-white  text-center p-10 text-black shadow-2xl rounded-lg'>
                <img className='w-[100px] h-[100px] rounded-full mx-auto ' src={photoURL} alt="" />
                <h1 className='text-2xl font-bold mt-5 '>{displayName}</h1>
                <h1 className='text-xl font-semibold'>{email}</h1>

            </div>
        </div>
    );
};

export default MyProfile;