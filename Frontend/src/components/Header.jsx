import React from "react";
import { FaSearch } from "react-icons/fa";

const Header = () => {
    return (
        <div className="flex items-center justify-between w-2/3 my-5">
            <div>Logo</div>
            <nav className="navbar flex flex-row items-center justify-around w-3/5">
                <div className="flex flex-row items-center justify-center w-96 h-9 bg-[#101010] rounded-full">
                    <input type="text" className="w-full h-9 rounded-sm bg-[#101010] rounded-l-full focus:outline-none px-5" />
                    <span className="w-[1px] bg-white h-7"></span>
                    <div className=" px-2 h-full aspect-square rounded-r-full flex items-center justify-start"><FaSearch /></div>
                </div>
                <button className="w-20 h-10 rounded-md hover:bg-[#101010]">Home</button>
                <button className="w-20 h-10 rounded-md hover:bg-[#101010]">Events</button>
                <button className="w-20 h-10 rounded-md hover:bg-[#101010]">Profile</button>
            </nav>
        </div>
    );
};

export default Header;
