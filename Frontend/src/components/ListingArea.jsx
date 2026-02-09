import { List } from "@mui/material";
import React from "react";
import ListingItem from "./ListingItem";
import dummyEvents from "../assets/fakeevents";

const ListingArea = () => {
    return (
        <div className="w-2/3">
            {
                dummyEvents.map((item, index) => (
                    <ListingItem
                        key={index}
                        item={item}
                    />
                ))
            }
        </div>
    );
};

export default ListingArea;
