const mongoose = require("mongoose");
const { Schema } = mongoose;

const eventSchema = new Schema({
    eventName: {
        type: String,
    },
    eventType: {
        type: String,
    },
    about: {
        type: String,
    },
    startDate: {
        type: Date,
    },
    endDate: {
        type: Date,
    },
    prize: {
        type: String,
    },
    participants: [
        {
            type: mongoose.Types.ObjectId,
        },
    ],
    organizer: {
        type: mongoose.Types.ObjectId,
    },
    date: { type: Date, default: Date.now },
});

const eventModel = mongoose.model("event", eventSchema);
module.exports = { eventModel };
