import React from "react";
import Header from "../components/Header";
import Filter from "../components/Filter";
import ListingArea from "../components/ListingArea";

const FindEvents = () => {
    return (
        <div className="w-full flex items-center justify-center flex-col">
            <Header />
            <div className="w-2/3 border-t border-white flex justify-end mb-5">
                <Filter />
            </div>

            <ListingArea />
        </div>
    );
};

export default FindEvents;
