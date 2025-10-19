import React from "react";

const Header = () => {
    return (
        <header className="flex items-center justify-between px-4 py-3  shadow-md w-full  shadow-gray-400 bg-white fixed top-0 z-50 ">
           
            <div className="flex items-center">
                <img
                    src="/logo.svg"
                    alt="Trip Planner Logo"
                    className="h-8 w-8 mr-2"
                />
                <span className="font-bold text-xl text-gray-800">Trip Planner</span>
            </div>

            
            <div>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition duration-200">
                    Login
                </button>
            </div>
        </header>
    );
};

export default Header;