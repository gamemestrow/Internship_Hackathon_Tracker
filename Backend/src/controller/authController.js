// const userModel = require("../model/userModel")

const { userModel } = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerController = async (req, res) => {
    try {
        const { username, email, phone, role, password } = await req.body;

        if (!username || !email || !phone || !role || !password) {
            res.status(400).json({
                message: "Please fill all the fields",
                success: false,
            });
        }

        bcrypt.genSalt(10, async (err, salt) => {
            if (err) {
                return res
                    .status(500)
                    .json({ error: err.message, success: false });
            }
            bcrypt.hash(password, salt, async (err, hashedPassword) => {
                if (err) {
                    return res
                        .status(500)
                        .json({ error: err.message, success: false });
                }
                const user = await userModel.create({
                    username,
                    email,
                    phone,
                    role,
                    password: hashedPassword,
                });

                const token = jwt.sign({ id: user._id, role: user.role }, "secret", {
                    expiresIn: "1d",
                });

                res.cookie("token", token, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "strict",
                    maxAge: 24 * 60 * 60 * 1000,
                });

                res.status(201).json({
                    message: "User registered successfully",
                    success: true,
                });
            });
        });
    } catch (error) {
        res.status(500).json({ error: error.message, success: false });
    }
};

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res
                .status(404)
                .json({ message: "User not found", success: false });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res
                .status(401)
                .json({ message: "Invalid credentials", success: false });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, "secret", {
            expiresIn: "1d",
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            message: "Login successful",
            success: true,
        });
    } catch (error) {
        res.status(500).json({ error: error.message, success: false });
    }
};



module.exports = {
    registerController,
    loginController,
};
