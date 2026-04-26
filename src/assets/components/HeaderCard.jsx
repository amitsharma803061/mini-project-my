
const HeaderCard = () => {
    return (
       <div className="w-full md:h-11/12 mx-auto h-20 flex flex-col md:flex-row justify-between items-center  bg-gradient-to-r from-[rgb(36,1,92)] to-[rgb(226,130,255)]">
          <h2 className="text-2xl font-semibold italic text-white ml-4">Smart Salon</h2> 
          <div className="flex items-center gap-5 mr-4">
            <h2 className="text-2xl italic font-semibold text-indigo-50">LOGIN</h2>
            <button className="btn bg-amber-600 text-xl italic text-indigo-50 w-40 h-10">Click to Me</button>
          </div>
       </div>
    );
};

export default HeaderCard;