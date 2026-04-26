
const Banner = () => {
    return (
        <div className="w-full md:w-full mx-auto md:h-60 bg-mauve-900">
            <div className="grid grid-cols-1 md:grid-cols-3 justify-between items-center">
                <div className="ml-5 text-2xl italic text-amber-50 space-y-2">
                    <h2>special discount for our salon</h2>
                    <p className="ml-20 text-6xl text-red-600">30%</p>
                    <h2>our location: <span className="text-amber-500">Kud kud pur kom tola, dinajpur</span></h2>
                </div>
                <div className="p-2 ml-10 md:ml-5">
                    <img className="w-90" src="/public/man.jpg" alt="" />
                </div>
                <div className="text-amber-700 italic text-5xl text-center space-y-2">
                    <p>Only</p>
                    <p>For</p>
                    <p>Man</p>
                    <p>Salon</p>
                </div>
            </div>
        </div>
    );
};

export default Banner;