import React from "react";
import SelectOtp from "./Select";
import { Button } from "@mui/material";

const Filter = () => {
    const filters = {
        Group_1: {
            Name: "Medium",
            Options: ["Online", "Offline"],
        },
        Group_2: {
            Name: "Prize",
            Options: ["Cash", "Non-Cash"],
        },
        Group_3: {
            Name: "Fees",
            Options: ["Paid", "Free"],
        },
    };
    return (
        <div className="w-2/3 h-16 flex items-center justify-end gap-5">
            {Object.values(filters).map((item, index) => (
                <SelectOtp
                    key={index}
                    index={index}
                    item={item}
                />
            ))}
            <Button
                variant="contained"
                sx={{ height: 30 }}
            >
                Apply
            </Button>
        </div>
    );
};

export default Filter;
