const { eventModel } = require("../model/eventModel");
const { userModel } = require("../model/userModel");
const jwt = require("jsonwebtoken");

const createEventController = async (req, res) => {
    try {
        const { eventName, eventType, about, startDate, endDate, prize } =
            req.body;
        if (
            !eventName ||
            !eventType ||
            !about ||
            !startDate ||
            !endDate ||
            !prize
        ) {
            return res.status(400).json({
                message: "Please fill all the fields",
                success: false,
            });
        }

        const decoded = jwt.verify(req.cookies.token, "secret");
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false,
            });
        }

        const event = await eventModel.create({
            eventName,
            eventType,
            about,
            startDate,
            endDate,
            prize,
            organizer: user._id,
        });
        res.status(201).json({
            message: "Event created successfully",
            data: event,
            success: true,
        });
    } catch (error) {
        res.status(500).json({ error: error.message, success: false });
    }
};

module.exports = { createEventController };
