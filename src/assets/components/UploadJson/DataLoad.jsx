import { use } from "react";
import LoadJson from "./LoadJson";
import FirstCard from "./firstCard";

const DataLoad = ({ promise }) => {
    const salons = use(promise);
    console.log(salons);


    return (
        <div>
            <LoadJson></LoadJson>


            {/* "id": 1,
            "hairstyle_name": "Textured Crop Fade",
            "hair_type": "Straight/Thin",
            "face_shape": "Oval/Round",
            "maintenance": "Low",
            "description": "Short, choppy layers on top with a high skin fade. Modern and easy to style.",
            "image": "https://example.com/images/crop-fade.jpg",
            "price": 25.00,
            "button_text": "Book Now",
            "is_trending": true */}

            <section className="w-full min-h-screen bg-red-100 py-5 space-y-4">
                <h2 className="text-4xl font-bold ml-20 ">All Hair Style list</h2>
                <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-3 space-y-3">
                        {
                            salons.map((salon) => <FirstCard key={salon.id} salon={salon}></FirstCard>)
                        }
                    </div>
                    <div className="md:col-span-3">
                        <div>
                            <h2>Hair cart name</h2>
                            <div>
                                <h2>Price:</h2>
                                <p>Work in progress</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DataLoad;