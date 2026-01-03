import { useEffect, useRef, useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { Link } from "react-router-dom";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const handleMenuClick = () => {
    // Logic to open the menu goes here
    console.log("Menu icon clicked");
    setShowMenu(!showMenu);
  };
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) === true
      ) {
        setShowMenu(false);
      }
    }

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  return (
    <div className="bg-amber-100 h-[120px] rounded-b-2xl shadow-xl w-full flex lg:justify-around items-center justify-between px-5 lg:pr-0">
      {/* <div className="text-3xl font-bold text-amber-800"></div> */}
      <img src="/bakery-logo.png" alt="logo" className="h-[120px] w-[120px]" />

      <li className=" gap-5  text-2xl font-semibold text-amber-800 justify-center items-center hidden  lg:flex">
        <Link
          to={"/"}
          className="hover:text-amber-400 hover:cursor-pointer hover:underline  hover:text-[27px] w-[90px]  text-center"
        >
          Home
        </Link>
        <Link
          to={"/"}
          className="hover:text-amber-400 hover:cursor-pointer hover:underline  hover:text-[27px] w-[90px]  text-center"
        >
          About
        </Link>
        <Link
          to={"/"}
          className="hover:text-amber-400 hover:cursor-pointer hover:underline  hover:text-[27px] w-[90px]  text-center"
        >
          Menu
        </Link>
        <Link
          to={"/"}
          className="hover:text-amber-400 hover:cursor-pointer hover:underline  hover:text-[27px] w-[90px]  text-center"
        >
          Blog
        </Link>
        <Link
          to={"/"}
          className="hover:text-amber-400 hover:cursor-pointer hover:underline  hover:text-[27px] w-[90px]  text-center"
        >
          Awards
        </Link>
      </li>

      <IoIosMenu
        className="text-4xl w-auto lg:hidden hover:text-amber-400 hover:cursor-pointer  flex pr-5"
        onClick={() => handleMenuClick()}
      />

      <div className=" px-5 py-2 rounded-4xl hidden  lg:flex bg-amber-300 shadow-sm  hover:bg-amber-400 ">
        Contact Us
      </div>
      {showMenu && (
        <div
          ref={menuRef}
          className="absolute z-50 top-[120px] right-5 bg-white  shadow-lg  flex w-[200px] flex-col items-center border lg:hidden rounded-2xl"
        >
          <div className="flex flex-col  w-full  text-sm   justify-center items-center lg:hidden ">
            <Link
              to={"/"}
              className="hover:text-amber-400  hover:cursor-pointer  border-b mx-1   text-[22px]  text-center py-2 "
            >
              Home
            </Link>
            <Link
              to={"/about"}
              className="hover:text-amber-400 hover:cursor-pointer  border-b mx-1   text-[22px]   text-center py-2"
            >
              About
            </Link>

            <Link
              to={"/blog"}
              className="hover:text-amber-400 hover:cursor-pointer border-b mx-1     text-[22px]   text-center py-2"
            >
              Blog
            </Link>
            <Link
              to={"/contact"}
              className="hover:text-amber-400 hover:cursor-pointer   mx-1  text-[22px]   text-center py-2"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
