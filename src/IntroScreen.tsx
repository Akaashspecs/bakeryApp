import { GiThreeFriends } from "react-icons/gi";
import { MdFamilyRestroom, MdGroups } from "react-icons/md";

const IntroScreen = ({ switchToComponentTwo, showText }) => {
  return (
    <div className="h-screen w-screen">
      <img
        src={"/images/restraunt.jpg"}
        className={`relative z-10 h-screen w-screen object-cover transition duration-700 ease-in-out ${
          showText ? "blur-sm " : "blur-none "
        }`}
        alt="imgss"
      />
      <div className=" bg-black_opacity absolute h-screen w-screen top-0 z-[20]  ">
        <h1
          className={`lg:text-[70px] text-[50px] px-8 xl:text-[80px] 2xl:text-[100px] font-title font-extralight mt-[10%] h-[140px] w-screen text-offWhite  lg:leading-[120px] transition duration-700 text-center ease-in-out   justify-center flex ${
            showText ? "opacity-100 " : "opacity-0 "
          }`}
        >
          Welcome to Neina Restaurant
        </h1>
        <div
          className={`bg-black_opacity mt-[30%] sm:mt-[15%] lg:mt-[10%] mx-[10%] md:mx-[20%] gap-16  rounded-xl border-orange-500 border-[2px] x-4 py-4 flex flex-col items-center`}
        >
          <div className="font-heading font-bold text-[20px] text-center  sm:text-[30px] lg:text-[40px] text-offWhite">
            Book your table as you desire
          </div>
          <div>
            <div className="font-title text-[25px] text-offWhite text-center">
              Come with your
            </div>
            <div className="flex gap-5 mt-2 text-lightGray">
              <div className="flex flex-col items-center text-lightGray">
                Friends <GiThreeFriends className="text-[28px] " />
              </div>
              <div className="flex flex-col items-center">
                Fellow Mates <MdGroups className="text-[28px]" />
              </div>
              <div className="flex flex-col items-center">
                Family <MdFamilyRestroom className="text-[28px]" />
              </div>
            </div>
          </div>

          <button
            onClick={() => switchToComponentTwo()}
            className="mt-[20px] text-[20px] bg-orange-500 px-6 py-1 rounded-md"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
