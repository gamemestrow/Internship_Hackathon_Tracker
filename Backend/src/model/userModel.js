const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
    username: {
        type: String,
    },
    email: {
        type: String,
    },
    phone: {
        type: String,
    },
    role: {
        type: String,
        enum: ['applier', 'organiser'],
    },
    password: {
        type: String,
    },
    requestFor: [
        {
            type: mongoose.Types.ObjectId,
        },
    ],
    date: { type: Date, default: Date.now },
});

const userModel = mongoose.model("user", userSchema);

module.exports = { userModel };
