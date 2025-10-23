import React from 'react';

const PlantOfWeek = () => {
    return (
        <div>
            <section className='bg-green-100 py-12 px-6 text-center rounded-2xl'>
                <h2 className="text-3xl font-bold text-green-700 mb-4">Plant of the Week</h2>


                <p className="max-w-2xl mx-auto mb-6">
                    This week's star is the
                    <span className="font-semibold">Peace Lily</span> — a stunning indoor plant known for
                    its elegant white blooms and air-purifying abilities. Perfect for bedrooms and
                    workspaces!
                </p>
                <img
                    className="mx-auto w-80 h-60 object-cover rounded-xl shadow-lg"
                    src="https://i.ibb.co.com/XZ1rg97J/3.jpg"
                    alt="Peace Lily"
                />

            </section>
        </div>
    );
};

export default PlantOfWeek;