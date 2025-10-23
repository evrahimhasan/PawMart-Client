import React from 'react';

const PlantCare = () => {
    return (
        <section className="bg-green-50 py-10 px-4 rounded-2xl">
            <h2 className="text-3xl font-bold text-center text-green-700 mb-8">Plant Care Tips</h2>

            <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="p-4 bg-white shadow rounded-xl">
                    <h3 className="text-xl font-semibold text-green-700 mb-2">Watering</h3>
                    <p>Water your indoor plants once or twice a week. Don't overwater—keep the soil slightly moist.</p>
                </div>

                <div className="p-4 bg-white shadow rounded-xl">
                    <h3 className="text-xl font-semibold text-green-700 mb-2">Sunlight</h3>
                    <p>Place your plants near windows for indirect sunlight. Avoid harsh direct rays for long hours.</p>
                </div>

                <div className="p-4 bg-white shadow rounded-xl">
                    <h3 className="text-xl font-semibold text-green-700 mb-2">Fertilizing</h3>
                    <p>Feed your plants every 4-6 weeks using organic fertilizer to promote healthy growth.</p>
                </div>
            </div>

        </section>
    );
};

export default PlantCare;