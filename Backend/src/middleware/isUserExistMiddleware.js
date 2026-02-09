const { userModel } = require("../model/userModel");
const isUserExist = async (req, res, next) => {
    try {
        const { email } = await req.body;

        const user = await userModel.findOne({ email });

        if (user) {
            return res
                .status(409)
                .json({
                    message: "User with given email already exists",
                    success: false,
                });
        }
        else{
        next();
        }
    } catch (error) {
        res.status(500).json({ error: error.message, success: false });
    }
};

module.exports = { isUserExist };
