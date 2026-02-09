import React from "react";
import { Button, Chip, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ListingItem = ({item, key}) => {
    const navigate = useNavigate();
    return (
        <div className="w-full h-48 flex bg-transparent text-white overflow-hidden border-t border-white py-5" key={key}>
            {/* Left Side: Image */}
            <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=500&q=80"
                alt="Listing"
                className="w-1/4 h-full object-cover rounded-2xl"
            />

            {/* Right Side: Content */}
            <div className="flex-1 flex flex-col justify-between px-6 py-2">
                <div>
                    <h2 className="text-2xl font-bold mb-2">
                        {item.eventName}
                    </h2>
                    <p className="text-gray-300 line-clamp-3">
                        {item.about}
                    </p>
                </div>

                <div className="flex justify-start gap-5 items-center">
                    <Button
                        variant="outlined"
                        sx={{
                            color: "white",
                            borderColor: "white",
                            textTransform: "none",
                            padding: "8px 24px",
                            borderRadius: "8px",
                            "&:hover": {
                                backgroundColor: "white",
                                color: "black", // Text turns black so it's visible on white bg
                                borderColor: "white",
                            },
                        }}
                        onClick={() => navigate("/eventdetail")}
                    >
                        More Details
                    </Button>

                    <Stack
                        direction="row"
                        spacing={1}
                    >
                        <Chip
                            label={item.eventType}
                            sx={{
                                color: "black",
                                backgroundColor: "white",
                                borderColor: "white",
                            }}
                            variant="outlined"
                        />
                    </Stack>
                </div>
            </div>
        </div>
    );
};

export default ListingItem;
