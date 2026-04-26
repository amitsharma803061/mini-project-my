
const FirstCard = ({salon}) => {
    return (
        <div className="w-110 md:w-150 h-105 grid grid-cols-2 gap-3 bg-gradient-to-r from-[rgb(8,119,146)] to-[rgb(187,56,143)]">
            <div className="space-y-2 ml-3">
                <img className="w-70 h-70  pt-3" src={salon.image} alt="" />
                <h2 className="text-xl text-white font-semibold">{salon.hairstyle_name}</h2>
                <h2 className="text-2xl text-white font-bold">Price:{salon.price}</h2>
                <button className="btn bg-amber-200 rounded-4xl text-xl text-green-600 font-bold w-50 h-10">Select Style</button>
            </div>
            <div className="space-y-3 pt-3">
                <p className="text-xl text-white font-semibold">{salon.description}.</p>
                <div className="text-xl text-white" >
                    <h2>Face_shape: <span className="text-amber-400 font-bold">{salon.face_shape}</span></h2>
                    <h2 className="mr-3">Maintenance: <span className="text-amber-400 font-bold">{salon.maintenance}</span></h2>
                    <img className="pt-2 ml-6 w-45 h-30 md:w-60 md:h-60" src={salon.image_title} alt="" />
                </div>
            </div>
        </div>
    );
};

export default FirstCard;