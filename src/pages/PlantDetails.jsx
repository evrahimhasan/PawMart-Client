import React, { useEffect, useState } from 'react';
import { FaStar, FaWarehouse } from 'react-icons/fa';
import { useParams } from 'react-router';

const PlantDetails = () => {
    const { plantId } = useParams();
    const [plant, setPlant] = useState(null);
    // console.log(plantId);

    useEffect(() => {
        fetch('/plants.json')
            .then(res => res.json())
            .then(data => {
                const foundPlant = data.find(p => p.plantId === parseInt(plantId));
                setPlant(foundPlant);
            });
    }, [plantId]);

    if (!plant) return <p>Loading.....</p>

    return (
        <div className=' container mx-auto my-10 space-y-5'>
            <div className="p-5 bg-gray-100  ">
                <div className="md:flex  ">
                    <div>
                        <img className="h-[350px] w-[350px] rounded-lg" src={plant.image} alt={plant.plantName} />
                    </div>
                    <div className="ml-[50px]">
                        <div className="md:ml-10 ">
                            <h1 className=" text-4xl font-bold">{plant.plantName}</h1>
                            <p className="mt-2 text-xl">
                                Price: <span className="text-[#632EE3] text-2xl">{plant.price}</span>
                            </p>

                        </div>
                        <div className=" ml-10 mt-8">

                            <div className="mt-5 md:mt-0">

                                <div>
                                    <FaStar className="text-orange-500 h-[50px] w-[50px]" />
                                </div>


                                <p>Average Ratings</p>
                                <h1 className="font-bold text-5xl">{plant.rating}</h1>
                            </div>

                        </div>
                        <div className=" ml-10 mt-8">

                            <div className="mt-5 md:mt-0">
                                <div>
                                    <FaWarehouse className="text-green-500 h-[50px] w-[50px]" />
                                </div>
                                <p>Available Stock</p>
                                <h1 className="font-bold text-5xl">{plant.availableStock}</h1>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <div>
                <h1 className='text-4xl font-bold'>description</h1>
                <p className='text-gray-400 mt-5'>{plant.description}</p>
            </div>
        </div>
    );
};

export default PlantDetails;